import { useEffect, useRef } from 'react';
import { useThemeColor } from '../theme/ThemeColorProvider';

/*
 * Lightweight WebGL Eulerian fluid simulation (advection + divergence + Jacobi pressure + gradient subtract + dye dissipation)
 * with an automatic Canvas 2D fluid-ribbon fallback when WebGL or float render targets are unavailable.
 */

const VERT_SRC = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const SPLAT_FRAG = `
  precision mediump float;
  varying vec2 vUv;
  uniform sampler2D uTarget;
  uniform float uAspect;
  uniform vec2 uPoint;
  uniform vec3 uValue;
  uniform float uRadius;
  void main() {
    vec2 p = vUv - uPoint;
    p.x *= uAspect;
    float splat = exp(-dot(p, p) / uRadius);
    vec3 base = texture2D(uTarget, vUv).xyz;
    gl_FragColor = vec4(base + splat * uValue, 1.0);
  }
`;

const ADVECT_FRAG = `
  precision mediump float;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform sampler2D uSource;
  uniform vec2 uTexelSize;
  uniform float uDt;
  uniform float uDissipation;
  void main() {
    vec2 coord = vUv - uDt * texture2D(uVelocity, vUv).xy * uTexelSize;
    gl_FragColor = uDissipation * texture2D(uSource, clamp(coord, 0.002, 0.998));
  }
`;

const DIVERGENCE_FRAG = `
  precision mediump float;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform vec2 uTexelSize;
  void main() {
    float L = texture2D(uVelocity, vUv - vec2(uTexelSize.x, 0.0)).x;
    float R = texture2D(uVelocity, vUv + vec2(uTexelSize.x, 0.0)).x;
    float T = texture2D(uVelocity, vUv + vec2(0.0, uTexelSize.y)).y;
    float B = texture2D(uVelocity, vUv - vec2(0.0, uTexelSize.y)).y;
    float div = 0.5 * (R - L + T - B);
    gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
  }
`;

const PRESSURE_FRAG = `
  precision mediump float;
  varying vec2 vUv;
  uniform sampler2D uPressure;
  uniform sampler2D uDivergence;
  uniform vec2 uTexelSize;
  void main() {
    float L = texture2D(uPressure, vUv - vec2(uTexelSize.x, 0.0)).x;
    float R = texture2D(uPressure, vUv + vec2(uTexelSize.x, 0.0)).x;
    float T = texture2D(uPressure, vUv + vec2(0.0, uTexelSize.y)).x;
    float B = texture2D(uPressure, vUv - vec2(0.0, uTexelSize.y)).x;
    float div = texture2D(uDivergence, vUv).x;
    float p = (L + R + B + T - div) * 0.25;
    gl_FragColor = vec4(p, 0.0, 0.0, 1.0);
  }
`;

const GRADIENT_FRAG = `
  precision mediump float;
  varying vec2 vUv;
  uniform sampler2D uPressure;
  uniform sampler2D uVelocity;
  uniform vec2 uTexelSize;
  void main() {
    float L = texture2D(uPressure, vUv - vec2(uTexelSize.x, 0.0)).x;
    float R = texture2D(uPressure, vUv + vec2(uTexelSize.x, 0.0)).x;
    float T = texture2D(uPressure, vUv + vec2(0.0, uTexelSize.y)).x;
    float B = texture2D(uPressure, vUv - vec2(0.0, uTexelSize.y)).x;
    vec2 vel = texture2D(uVelocity, vUv).xy - vec2(R - L, T - B) * 0.5;
    gl_FragColor = vec4(vel, 0.0, 1.0);
  }
`;

const DISPLAY_FRAG = `
  precision mediump float;
  varying vec2 vUv;
  uniform sampler2D uDye;
  uniform float uIntensity;
  void main() {
    vec3 c = texture2D(uDye, vUv).rgb;
    float energy = max(c.r, max(c.g, c.b));
    float alpha = clamp(energy * uIntensity, 0.0, 0.28);
    gl_FragColor = vec4(c * alpha, alpha);
  }
`;

function compileShader(gl, type, source) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, source);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

function createProgram(gl, fragSrc) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  const uniforms = {};
  const count = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < count; i++) {
    const info = gl.getActiveUniform(prog, i);
    if (info) uniforms[info.name] = gl.getUniformLocation(prog, info.name);
  }
  return { prog, uniforms };
}

function createFBO(gl, w, h, internalFormat, format, type, filter) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, w, h, 0, format, type, null);

  const fbo = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  if (status !== gl.FRAMEBUFFER_COMPLETE) {
    gl.deleteFramebuffer(fbo);
    gl.deleteTexture(tex);
    return null;
  }
  return { tex, fbo, w, h };
}

function createDoubleFBO(gl, w, h, internalFormat, format, type, filter) {
  const a = createFBO(gl, w, h, internalFormat, format, type, filter);
  const b = createFBO(gl, w, h, internalFormat, format, type, filter);
  if (!a || !b) {
    if (a) {
      gl.deleteFramebuffer(a.fbo);
      gl.deleteTexture(a.tex);
    }
    if (b) {
      gl.deleteFramebuffer(b.fbo);
      gl.deleteTexture(b.tex);
    }
    return null;
  }
  return {
    read: a,
    write: b,
    swap() {
      const tmp = this.read;
      this.read = this.write;
      this.write = tmp;
    },
    destroy() {
      gl.deleteFramebuffer(this.read.fbo);
      gl.deleteTexture(this.read.tex);
      gl.deleteFramebuffer(this.write.fbo);
      gl.deleteTexture(this.write.tex);
    },
  };
}

function getSplatPalette(theme, idx, tokens) {
  const toUnit = (c) => [c.r / 255, c.g / 255, c.b / 255];
  const list =
    theme === 'light'
      ? [toUnit(tokens.accentLight), toUnit(tokens.baseRgb), toUnit(tokens.glowBrightRgb)]
      : [toUnit(tokens.deepRgb), toUnit(tokens.baseRgb), toUnit(tokens.glowBrightRgb)];
  return list[idx % list.length];
}

export default function LiquidTrail({ enabled, theme, tier, paused }) {
  const { animatedTokensRef } = useThemeColor();
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !enabled || paused) return;

    const simRes = tier === 'tablet' ? 96 : 128;
    const dyeRes = tier === 'tablet' ? 256 : 384;
    const pressureIterations = tier === 'tablet' ? 10 : 14;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
    });

    // Try WebGL half-float or float FBOs; fall back to Canvas 2D fluid ribbons if unavailable
    let webglReady = false;
    let cleanupWebGL = null;

    if (gl) {
      const halfFloatExt = gl.getExtension('OES_texture_half_float');
      const halfLinear = gl.getExtension('OES_texture_half_float_linear');
      const floatExt = gl.getExtension('OES_texture_float');
      const floatLinear = gl.getExtension('OES_texture_float_linear');

      const texType = halfFloatExt
        ? halfFloatExt.HALF_FLOAT_OES
        : floatExt
          ? gl.FLOAT
          : gl.UNSIGNED_BYTE;
      const texFilter = halfFloatExt
        ? halfLinear
          ? gl.LINEAR
          : gl.NEAREST
        : floatLinear
          ? gl.LINEAR
          : gl.NEAREST;

      const splatProg = createProgram(gl, SPLAT_FRAG);
      const advectProg = createProgram(gl, ADVECT_FRAG);
      const divProg = createProgram(gl, DIVERGENCE_FRAG);
      const pressProg = createProgram(gl, PRESSURE_FRAG);
      const gradProg = createProgram(gl, GRADIENT_FRAG);
      const dispProg = createProgram(gl, DISPLAY_FRAG);

      const aspect = window.innerWidth / Math.max(1, window.innerHeight);
      const simW = Math.max(64, Math.round(simRes * Math.max(1, aspect)));
      const simH = simRes;
      const dyeW = Math.max(128, Math.round(dyeRes * Math.max(1, aspect)));
      const dyeH = dyeRes;

      const velocity =
        splatProg && advectProg && divProg && pressProg && gradProg && dispProg
          ? createDoubleFBO(gl, simW, simH, gl.RGBA, gl.RGBA, texType, texFilter)
          : null;
      const dye = velocity ? createDoubleFBO(gl, dyeW, dyeH, gl.RGBA, gl.RGBA, texType, texFilter) : null;
      const divergence = dye ? createFBO(gl, simW, simH, gl.RGBA, gl.RGBA, texType, texFilter) : null;
      const pressure = divergence
        ? createDoubleFBO(gl, simW, simH, gl.RGBA, gl.RGBA, texType, texFilter)
        : null;

      if (velocity && dye && divergence && pressure && texType !== gl.UNSIGNED_BYTE) {
        webglReady = true;

        const quad = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, quad);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

        const blit = (progObj, targetFbo, w, h) => {
          gl.useProgram(progObj.prog);
          const loc = gl.getAttribLocation(progObj.prog, 'aPosition');
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
          gl.bindFramebuffer(gl.FRAMEBUFFER, targetFbo);
          gl.viewport(0, 0, w, h);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        };

        const bindTex = (unit, tex, uniformLoc) => {
          gl.activeTexture(gl.TEXTURE0 + unit);
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.uniform1i(uniformLoc, unit);
        };

        const resize = () => {
          const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
          canvas.width = Math.floor(window.innerWidth * dpr);
          canvas.height = Math.floor(window.innerHeight * dpr);
          canvas.style.width = `${window.innerWidth}px`;
          canvas.style.height = `${window.innerHeight}px`;
        };
        resize();

        let dragging = false;
        let hasDragged = false;
        let downX = 0;
        let downY = 0;
        let lastX = 0;
        let lastY = 0;
        let energy = 0;
        let colorSeq = 0;
        let rafId = 0;
        let lastTime = performance.now();

        const splat = (nx, ny, dx, dy) => {
          const curAspect = canvas.width / Math.max(1, canvas.height);
          gl.useProgram(splatProg.prog);
          bindTex(0, velocity.read.tex, splatProg.uniforms.uTarget);
          gl.uniform1f(splatProg.uniforms.uAspect, curAspect);
          gl.uniform2f(splatProg.uniforms.uPoint, nx, ny);
          gl.uniform3f(splatProg.uniforms.uValue, dx * 5.2, dy * 5.2, 0);
          gl.uniform1f(splatProg.uniforms.uRadius, 0.0022);
          blit(splatProg, velocity.write.fbo, simW, simH);
          velocity.swap();

          const col = getSplatPalette(themeRef.current, colorSeq++, animatedTokensRef.current);
          bindTex(0, dye.read.tex, splatProg.uniforms.uTarget);
          gl.uniform3f(splatProg.uniforms.uValue, col[0] * 0.26, col[1] * 0.26, col[2] * 0.26);
          gl.uniform1f(splatProg.uniforms.uRadius, 0.0036);
          blit(splatProg, dye.write.fbo, dyeW, dyeH);
          dye.swap();

          energy = 1.0;
        };

        const step = (now) => {
          rafId = 0;
          gl.disable(gl.BLEND);
          const dt = Math.min(0.032, (now - lastTime) / 1000);
          lastTime = now;

          // Advect velocity
          gl.useProgram(advectProg.prog);
          bindTex(0, velocity.read.tex, advectProg.uniforms.uVelocity);
          bindTex(1, velocity.read.tex, advectProg.uniforms.uSource);
          gl.uniform2f(advectProg.uniforms.uTexelSize, 1 / simW, 1 / simH);
          gl.uniform1f(advectProg.uniforms.uDt, dt);
          gl.uniform1f(advectProg.uniforms.uDissipation, 0.965);
          blit(advectProg, velocity.write.fbo, simW, simH);
          velocity.swap();

          // Divergence
          gl.useProgram(divProg.prog);
          bindTex(0, velocity.read.tex, divProg.uniforms.uVelocity);
          gl.uniform2f(divProg.uniforms.uTexelSize, 1 / simW, 1 / simH);
          blit(divProg, divergence.fbo, simW, simH);

          // Pressure solve
          gl.useProgram(pressProg.prog);
          gl.uniform2f(pressProg.uniforms.uTexelSize, 1 / simW, 1 / simH);
          bindTex(1, divergence.tex, pressProg.uniforms.uDivergence);
          for (let i = 0; i < pressureIterations; i++) {
            bindTex(0, pressure.read.tex, pressProg.uniforms.uPressure);
            blit(pressProg, pressure.write.fbo, simW, simH);
            pressure.swap();
          }

          // Gradient subtract
          gl.useProgram(gradProg.prog);
          bindTex(0, pressure.read.tex, gradProg.uniforms.uPressure);
          bindTex(1, velocity.read.tex, gradProg.uniforms.uVelocity);
          gl.uniform2f(gradProg.uniforms.uTexelSize, 1 / simW, 1 / simH);
          blit(gradProg, velocity.write.fbo, simW, simH);
          velocity.swap();

          // Advect & dissipate dye
          gl.useProgram(advectProg.prog);
          bindTex(0, velocity.read.tex, advectProg.uniforms.uVelocity);
          bindTex(1, dye.read.tex, advectProg.uniforms.uSource);
          gl.uniform2f(advectProg.uniforms.uTexelSize, 1 / dyeW, 1 / dyeH);
          gl.uniform1f(advectProg.uniforms.uDt, dt);
          gl.uniform1f(advectProg.uniforms.uDissipation, 0.948);
          blit(advectProg, dye.write.fbo, dyeW, dyeH);
          dye.swap();

          // Render to screen with premultiplied alpha blending
          gl.bindFramebuffer(gl.FRAMEBUFFER, null);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.enable(gl.BLEND);
          gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
          gl.useProgram(dispProg.prog);
          bindTex(0, dye.read.tex, dispProg.uniforms.uDye);
          gl.uniform1f(dispProg.uniforms.uIntensity, themeRef.current === 'light' ? 0.24 : 0.36);
          blit(dispProg, null, canvas.width, canvas.height);
          gl.disable(gl.BLEND);

          energy *= 0.955;
          if (dragging || energy > 0.015) {
            rafId = requestAnimationFrame(step);
          } else {
            gl.bindFramebuffer(gl.FRAMEBUFFER, null);
            gl.clear(gl.COLOR_BUFFER_BIT);
          }
        };

        const ensureRunning = () => {
          if (!rafId) {
            lastTime = performance.now();
            rafId = requestAnimationFrame(step);
          }
        };

        const onPointerDown = (e) => {
          if (e.pointerType === 'touch' || e.button !== 0) return;
          dragging = true;
          hasDragged = false;
          downX = e.clientX;
          downY = e.clientY;
          lastX = e.clientX;
          lastY = e.clientY;
        };

        const onPointerMove = (e) => {
          if (!dragging || e.pointerType === 'touch') return;
          if (!hasDragged) {
            if (Math.hypot(e.clientX - downX, e.clientY - downY) < 5) return;
            hasDragged = true;
          }
          const dx = (e.clientX - lastX) / Math.max(1, window.innerWidth);
          const dy = -(e.clientY - lastY) / Math.max(1, window.innerHeight);
          lastX = e.clientX;
          lastY = e.clientY;
          if (Math.abs(dx) + Math.abs(dy) > 0.0005) {
            const nx = e.clientX / Math.max(1, window.innerWidth);
            const ny = 1 - e.clientY / Math.max(1, window.innerHeight);
            splat(nx, ny, dx * 15, dy * 15);
            ensureRunning();
          }
        };

        const stopDrag = () => {
          dragging = false;
          hasDragged = false;
        };

        window.addEventListener('resize', resize, { passive: true });
        window.addEventListener('pointerdown', onPointerDown, { passive: true });
        window.addEventListener('pointermove', onPointerMove, { passive: true });
        window.addEventListener('pointerup', stopDrag, { passive: true });
        window.addEventListener('pointercancel', stopDrag, { passive: true });
        window.addEventListener('blur', stopDrag);

        cleanupWebGL = () => {
          if (rafId) cancelAnimationFrame(rafId);
          window.removeEventListener('resize', resize);
          window.removeEventListener('pointerdown', onPointerDown);
          window.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('pointerup', stopDrag);
          window.removeEventListener('pointercancel', stopDrag);
          window.removeEventListener('blur', stopDrag);
          velocity.destroy();
          dye.destroy();
          gl.deleteFramebuffer(divergence.fbo);
          gl.deleteTexture(divergence.tex);
          pressure.destroy();
          gl.deleteBuffer(quad);
          [splatProg, advectProg, divProg, pressProg, gradProg, dispProg].forEach((p) => {
            if (p) gl.deleteProgram(p.prog);
          });
        };
      } else {
        // Clean up any partial FBOs if WebGL float FBO check failed
        velocity?.destroy();
        dye?.destroy();
        if (divergence) {
          gl.deleteFramebuffer(divergence.fbo);
          gl.deleteTexture(divergence.tex);
        }
        pressure?.destroy();
      }
    }

    if (webglReady && cleanupWebGL) {
      return cleanupWebGL;
    }

    // Fallback: Optimized Canvas 2D fluid-like diffusive trail
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize2d = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize2d();

    const blobs = [];
    let dragging = false;
    let hasDragged = false;
    let downX = 0;
    let downY = 0;
    let lastX = 0;
    let lastY = 0;
    let rafId = 0;

    const addBlob = (x, y, vx, vy) => {
      const baseHue = animatedTokensRef.current.hue ?? 265;
      blobs.push({
        x,
        y,
        vx: vx * 0.25 + (Math.random() - 0.5) * 0.6,
        vy: vy * 0.25 + (Math.random() - 0.5) * 0.6,
        r: 20 + Math.random() * 12,
        life: 1,
        hue: (baseHue - 10 + Math.random() * 24 + 360) % 360,
      });
      if (blobs.length > 60) blobs.shift();
    };

    const tick2d = () => {
      rafId = 0;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const maxAlpha = themeRef.current === 'light' ? 0.07 : 0.11;

      for (let i = blobs.length - 1; i >= 0; i--) {
        const b = blobs[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.94;
        b.vy *= 0.94;
        b.r += 0.45;
        b.life -= 0.032;
        if (b.life <= 0) {
          blobs.splice(i, 1);
          continue;
        }
        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        grad.addColorStop(0, `hsla(${b.hue}, 82%, 68%, ${(b.life * maxAlpha).toFixed(3)})`);
        grad.addColorStop(1, `hsla(${b.hue}, 82%, 68%, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (blobs.length > 0 || dragging) {
        rafId = requestAnimationFrame(tick2d);
      }
    };

    const onDown = (e) => {
      if (e.pointerType === 'touch' || e.button !== 0) return;
      dragging = true;
      hasDragged = false;
      downX = e.clientX;
      downY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onMove = (e) => {
      if (!dragging || e.pointerType === 'touch') return;
      if (!hasDragged) {
        if (Math.hypot(e.clientX - downX, e.clientY - downY) < 5) return;
        hasDragged = true;
      }
      addBlob(e.clientX, e.clientY, e.clientX - lastX, e.clientY - lastY);
      lastX = e.clientX;
      lastY = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(tick2d);
    };

    const stop2d = () => {
      dragging = false;
      hasDragged = false;
    };

    window.addEventListener('resize', resize2d, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', stop2d, { passive: true });
    window.addEventListener('pointercancel', stop2d, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize2d);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', stop2d);
      window.removeEventListener('pointercancel', stop2d);
    };
  }, [enabled, tier, paused]);

  if (!enabled) return null;

  return <canvas ref={canvasRef} className="ib-layer" aria-hidden="true" />;
}
