import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Copy, Mail, Send } from 'lucide-react';
import { SITE_META } from '../data/portfolio';
import { GitHubMark, LinkedInMark } from './SocialMarks';

export default function Contact() {
  const formRef = useRef(null);
  const announceTimerRef = useRef(null);
  const [liveErrorAnnouncement, setLiveErrorAnnouncement] = useState('');
  const [draftStatus, setDraftStatus] = useState('');
  const [copied, setCopied] = useState(false);

  // Sync aria-invalid and dynamic aria-describedby strictly after interaction
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const dirtyState = new WeakMap();
    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');

    const linkError = (el, shown) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const updateControlState = (el, isInvalid, announce = false) => {
      el.setAttribute('aria-invalid', isInvalid ? 'true' : 'false');
      linkError(el, isInvalid);
      if (!supportsUserInvalid) {
        el.classList.toggle('user-invalid-fallback', isInvalid);
        el.classList.toggle('user-valid-fallback', !isInvalid);
      }

      if (announce && isInvalid) {
        const errorEl = el.dataset.error ? document.getElementById(el.dataset.error) : null;
        const labelEl = el.labels?.[0];
        const prefix = labelEl ? `${labelEl.textContent.trim()}: ` : '';
        const text = errorEl ? errorEl.textContent.replace(/\s+/g, ' ').trim() : '';
        clearTimeout(announceTimerRef.current);
        setLiveErrorAnnouncement('');
        announceTimerRef.current = setTimeout(() => {
          setLiveErrorAnnouncement(`${prefix}${text}`);
        }, 450);
      } else if (!isInvalid) {
        clearTimeout(announceTimerRef.current);
        setLiveErrorAnnouncement('');
      }
    };

    const syncFromPseudoOrFallback = (el, announce = false) => {
      if (!el.matches?.('input, textarea')) return;
      if (supportsUserInvalid) {
        updateControlState(el, el.matches(':user-invalid'), announce);
      } else {
        const state = dirtyState.get(el);
        if (state?.hasBlurred) {
          updateControlState(el, !el.validity.valid, announce);
        }
      }
    };

    form.querySelectorAll('input, textarea').forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
    });

    const handleBlur = (e) => {
      const el = e.target;
      if (!el.matches?.('input, textarea')) return;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        state.hasBlurred = true;
        dirtyState.set(el, state);
        if (state.hasInteracted) {
          updateControlState(el, !el.validity.valid, true);
        }
      } else {
        syncFromPseudoOrFallback(el, true);
      }
    };

    const handleInput = (e) => {
      const el = e.target;
      if (!el.matches?.('input, textarea')) return;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        state.hasInteracted = true;
        dirtyState.set(el, state);
      }
      if (el.validity.valid) {
        el.classList.remove('user-invalid-fallback');
        updateControlState(el, false, false);
      } else if (el.getAttribute('aria-invalid') === 'true' || !supportsUserInvalid) {
        syncFromPseudoOrFallback(el, false);
      }
    };

    const handleInvalid = (e) => {
      const el = e.target;
      if (!el.matches?.('input, textarea')) return;
      if (!supportsUserInvalid) {
        dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
      }
      updateControlState(el, true, false);
    };

    form.addEventListener('blur', handleBlur, true);
    form.addEventListener('input', handleInput);
    form.addEventListener('invalid', handleInvalid, true);

    return () => {
      clearTimeout(announceTimerRef.current);
      form.removeEventListener('blur', handleBlur, true);
      form.removeEventListener('input', handleInput);
      form.removeEventListener('invalid', handleInvalid, true);
    };
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    if (!form.checkValidity()) {
      const controls = form.querySelectorAll('input, textarea');
      let firstInvalid = null;
      controls.forEach((el) => {
        if (!el.validity.valid) {
          el.classList.add('user-invalid-fallback');
          el.setAttribute('aria-invalid', 'true');
          const errorId = el.dataset.error;
          if (errorId) {
            const ids = (el.getAttribute('aria-describedby') || '')
              .split(/\s+/)
              .filter((id) => id && id !== errorId);
            ids.push(errorId);
            el.setAttribute('aria-describedby', ids.join(' '));
          }
          if (!firstInvalid) firstInvalid = el;
        }
      });
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return;
    }

    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const senderEmail = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    const body = [message, '', `From: ${name}`, `Reply-to: ${senderEmail}`].join('\n');

    const mailtoHref = `mailto:${SITE_META.email}?subject=${encodeURIComponent(
      `Portfolio enquiry from ${name}`,
    )}&body=${encodeURIComponent(body)}`;

    setDraftStatus(
      `Email draft prepared for ${SITE_META.email}. If your email app does not open automatically, copy the address directly.`,
    );
    window.location.href = mailtoHref;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto w-[min(100%-2rem,76rem)] py-14 md:py-22 border-t border-[var(--line)]"
    >
      <div className="panel-card rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
        <div className="flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs sm:text-sm font-bold tracking-[0.12em] uppercase text-[var(--accent-bright)] mb-2">
              Contact
            </p>
            <h2 className="heading-section text-[var(--text)] mb-4">
              Let’s talk<span className="text-[var(--accent-bright)]">.</span>
            </h2>
            <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed max-w-[44ch]">
              Reach out about internships, entry-level full-stack or backend roles, and software
              collaborations.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${SITE_META.email}`}
                className="inline-flex items-center gap-2 min-h-11 font-bold text-base sm:text-lg text-[var(--accent-bright)] break-all no-underline hover:underline underline-offset-4"
              >
                <Mail className="size-5 shrink-0" aria-hidden="true" />
                <span>{SITE_META.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 min-h-11 px-3.5 py-1.5 rounded-full border border-[var(--line)] bg-[var(--surface-elevated)] text-xs font-semibold text-[var(--text)] hover:border-[var(--accent-bright)] transition-colors cursor-pointer"
              >
                <Copy className="size-3.5 text-[var(--accent-bright)]" aria-hidden="true" />
                <span>{copied ? 'Copied' : 'Copy email'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 min-h-11 text-sm font-semibold text-[var(--muted)] hover:text-[var(--accent-bright)] no-underline hover:underline underline-offset-4"
              >
                <LinkedInMark />
                <span>LinkedIn</span>
              </a>
              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 min-h-11 text-sm font-semibold text-[var(--muted)] hover:text-[var(--accent-bright)] no-underline hover:underline underline-offset-4"
              >
                <GitHubMark />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        <form ref={formRef} id="contact-form" onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div aria-live="polite" className="visually-hidden">
            {liveErrorAnnouncement}
          </div>

          <div>
            <label htmlFor="contact-name" className="block text-sm font-bold text-[var(--text)] mb-1.5">
              Name <span aria-hidden="true" className="text-[var(--accent)]">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              enterKeyHint="next"
              required
              maxLength={100}
              data-error="contact-name-error"
              className="field-input"
            />
            <div id="contact-name-error" className="error-msg">
              <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
              <span>Please enter your name.</span>
            </div>
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-sm font-bold text-[var(--text)] mb-1">
              Email <span aria-hidden="true" className="text-[var(--accent)]">*</span>
            </label>
            <span id="contact-email-hint" className="block text-xs text-[var(--muted)] mb-1.5">
              Format: you@example.com
            </span>
            <input
              id="contact-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              required
              maxLength={150}
              aria-describedby="contact-email-hint"
              data-error="contact-email-error"
              className="field-input"
            />
            <div id="contact-email-error" className="error-msg">
              <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
              <span>Enter an email address in the format you@example.com.</span>
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-sm font-bold text-[var(--text)] mb-1.5">
              Message <span aria-hidden="true" className="text-[var(--accent)]">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              enterKeyHint="send"
              required
              maxLength={1000}
              data-error="contact-message-error"
              className="field-input resize-y"
            />
            <div id="contact-message-error" className="error-msg">
              <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
              <span>Please include a short message before opening your email draft.</span>
            </div>
          </div>

          <div className="pt-1 flex flex-col items-start gap-2">
            <button
              type="submit"
              className="btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-12 px-6 py-2.5 rounded-full bg-[var(--button)] text-[var(--button-text)] font-bold hover:brightness-110 transition-all cursor-pointer"
            >
              <Send className="size-4" aria-hidden="true" />
              <span>Open email draft</span>
            </button>
            <p className="text-xs sm:text-sm text-[var(--muted)] m-0">
              No third-party form backend is required — the draft opens directly in your email app.
            </p>

            {draftStatus && (
              <p
                role="status"
                aria-live="polite"
                className="mt-1 inline-flex items-start gap-2 text-sm font-medium text-[var(--success)]"
              >
                <CheckCircle2 className="size-4 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{draftStatus}</span>
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
