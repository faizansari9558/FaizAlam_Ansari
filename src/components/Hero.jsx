import { ArrowDownRight, Download, Mail, Mouse } from 'lucide-react';
import { SITE_META } from '../data/portfolio';
import { GitHubMark, LinkedInMark } from './SocialMarks';

export default function Hero({ onNavigate }) {
  return (
    <section
      id="top"
      className="hero-atmosphere relative lg:min-h-[calc(100dvh-4.1rem)] flex flex-col justify-center pt-3 pb-10 sm:pt-4 sm:pb-12 lg:pt-2 lg:pb-11 border-b border-[var(--line)]"
    >
      <div className="mx-auto w-[min(100%-2rem,76rem)] grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] items-center gap-6 lg:gap-8">
        <div className="reveal-rise">
          <p className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 sm:py-1 rounded-full border border-[var(--line)] bg-[var(--surface)]/90 text-[var(--accent-bright)] text-[0.68rem] sm:text-xs font-bold tracking-[0.08em] sm:tracking-[0.11em] uppercase shadow-xs">
            <span
              className="inline-block size-2 rounded-full bg-[var(--accent-bright)] shrink-0"
              aria-hidden="true"
            />
            <span>{SITE_META.availability}</span>
          </p>

          <h1 id="main-heading" tabIndex={-1} className="display-hero mt-4 mb-3 text-[var(--text)]">
            {SITE_META.firstLine}
            <br />
            <em>{SITE_META.lastLine}</em>
          </h1>

          <p className="text-lg sm:text-2xl font-bold text-[var(--text)] tracking-tight">
            {SITE_META.role}
          </p>

          <p className="mt-0.5 text-sm sm:text-[0.95rem] font-medium text-[var(--muted)]">
            {SITE_META.subRole}
          </p>

          <p className="mt-1.5 text-xs sm:text-sm font-semibold tracking-wide text-[var(--accent-bright)]">
            {SITE_META.location} · {SITE_META.universityBadge}
          </p>

          <p className="mt-2.5 max-w-[33rem] text-sm sm:text-base text-[var(--muted)] leading-relaxed">
            {SITE_META.heroLede}
          </p>

          <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
            <a
              href="#work"
              onClick={(e) => onNavigate(e, 'home', '#work')}
              className="btn-primary inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 rounded-full bg-[var(--button)] text-[var(--button-text)] text-sm sm:text-base font-bold no-underline shadow-[0_12px_30px_-10px_color-mix(in_oklab,var(--button)_65%,transparent)] hover:brightness-110 transition-all"
            >
              <span>Explore selected work</span>
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>

            <a
              href={SITE_META.resumeUrl}
              download="Faiz_Alam_Ansari_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] text-sm sm:text-base font-semibold no-underline hover:border-[var(--accent-bright)] transition-colors"
            >
              <Download className="size-4 text-[var(--accent-bright)]" aria-hidden="true" />
              <span>Download résumé</span>
            </a>
          </div>

          <ul className="mt-4 flex flex-wrap items-center gap-x-5 sm:gap-x-6 gap-y-1.5 list-none p-0 m-0">
            <li>
              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 min-h-10 text-sm font-semibold text-[var(--muted)] hover:text-[var(--accent-bright)] no-underline hover:underline underline-offset-4 transition-colors"
              >
                <GitHubMark />
                <span>GitHub</span>
              </a>
            </li>
            <li>
              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 min-h-10 text-sm font-semibold text-[var(--muted)] hover:text-[var(--accent-bright)] no-underline hover:underline underline-offset-4 transition-colors"
              >
                <LinkedInMark />
                <span>LinkedIn</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SITE_META.email}`}
                className="inline-flex items-center gap-2 min-h-10 text-xs sm:text-sm font-semibold text-[var(--muted)] hover:text-[var(--accent-bright)] no-underline hover:underline underline-offset-4 transition-colors break-all"
              >
                <Mail className="size-4" aria-hidden="true" />
                <span>{SITE_META.email}</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Layered editorial cutout composition sized generously while fitting above the fold */}
        <div className="editorial-stage mx-auto w-full max-w-[26rem] sm:max-w-[28rem] lg:max-w-[34rem] pt-1 pb-5">
          <div className="portrait-halo" aria-hidden="true" />

          {/* Subtle architectural blueprint lines behind subject */}
          <svg
            viewBox="0 0 460 480"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-30 -z-10"
          >
            <g stroke="currentColor" strokeWidth="1" className="text-[var(--line)]">
              <line x1="40" y1="20" x2="40" y2="450" />
              <line x1="420" y1="20" x2="420" y2="450" />
              <line x1="15" y1="84" x2="445" y2="84" />
              <line x1="15" y1="360" x2="445" y2="360" />
              <circle cx="230" cy="220" r="155" fill="none" strokeDasharray="4 6" />
            </g>
          </svg>

          {/* Bold violet starburst geometric element behind left shoulder/waist */}
          <svg
            viewBox="0 0 200 200"
            aria-hidden="true"
            className="pointer-events-none absolute left-[4%] bottom-[14%] w-[42%] h-auto z-0 text-[var(--button)]"
          >
            <g fill="currentColor" transform="translate(100 100)">
              <rect x="-18" y="-92" width="36" height="184" rx="4" />
              <rect x="-18" y="-92" width="36" height="184" rx="4" transform="rotate(60)" />
              <rect x="-18" y="-92" width="36" height="184" rx="4" transform="rotate(120)" />
            </g>
          </svg>

          {/* Solid background typography layer behind subject */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[30%] z-0 text-center editorial-backdrop-type text-[var(--text)]"
          >
            <div className="whitespace-nowrap">JUNIOR SOFTWARE</div>
            <div className="whitespace-nowrap mt-[0.04em]">DEVELOPER</div>
          </div>

          {/* Spark ticks near upper-right of head */}
          <svg
            viewBox="0 0 60 60"
            aria-hidden="true"
            className="pointer-events-none absolute right-[20%] top-[1%] w-9 sm:w-11 h-auto z-20"
          >
            <line x1="10" y1="26" x2="18" y2="6" stroke="var(--text)" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="22" y1="34" x2="44" y2="16" stroke="var(--accent-bright)" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="28" y1="44" x2="50" y2="38" stroke="var(--text)" strokeWidth="3.2" strokeLinecap="round" />
          </svg>

          {/* Hand-drawn wave accent near elbow */}
          <svg
            viewBox="0 0 76 30"
            aria-hidden="true"
            className="pointer-events-none absolute left-[15%] bottom-[24%] w-11 sm:w-13 h-auto z-30"
          >
            <path
              d="M4 12 Q 18 3, 34 12 T 68 12"
              fill="none"
              stroke="var(--text)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M10 21 Q 24 12, 40 21 T 72 21"
              fill="none"
              stroke="var(--accent-bright)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>

          {/* Foreground HD cutout portrait */}
          <div className="relative z-10 mx-auto w-[68%] sm:w-[66%] flex justify-center">
            <picture className="flex justify-center w-full">
              <source srcSet="/assets/faiz-hero-cutout.webp" type="image/webp" />
              <img
                src="/assets/faiz-hero-cutout.png"
                alt="Portrait of Faiz Alam Ansari wearing an olive button-down shirt"
                width={544}
                height={976}
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="block w-auto max-w-full max-h-[29rem] lg:max-h-[clamp(26rem,71dvh,35.5rem)] h-auto aspect-[544/976] object-contain object-bottom drop-shadow-[0_24px_34px_rgba(6,4,14,0.45)]"
              />
            </picture>

            {/* Bottom fade mask so the portrait blends smoothly into the hero baseline */}
            <div
              className="pointer-events-none absolute inset-x-[-20%] bottom-0 h-14 bg-gradient-to-t from-[var(--canvas)] via-[var(--canvas)]/70 to-transparent"
              aria-hidden="true"
            />
          </div>

          {/* Outlined typography layer in front of torso for magazine depth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[30%] z-20 text-center editorial-backdrop-type editorial-outline-type"
          >
            <div className="whitespace-nowrap">JUNIOR SOFTWARE</div>
            <div className="whitespace-nowrap mt-[0.04em]">DEVELOPER</div>
          </div>

          {/* Circular Scroll Down badge anchored at bottom center */}
          <a
            href="#work"
            onClick={(e) => onNavigate(e, 'home', '#work')}
            aria-label="Scroll down to selected work"
            className="group absolute left-1/2 -translate-x-1/2 bottom-0 z-30 inline-flex items-center justify-center size-18 sm:size-20 rounded-full bg-[var(--surface)] border border-[var(--line)] shadow-[0_14px_32px_rgba(8,5,20,0.45)] no-underline hover:scale-105 transition-transform"
          >
            <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 w-full h-full">
              <defs>
                <path
                  id="scrollCirclePath"
                  d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                />
              </defs>
              <text
                fill="currentColor"
                fontSize="8.3"
                fontWeight="700"
                letterSpacing="2.4"
                className="text-[var(--text)] uppercase"
              >
                <textPath href="#scrollCirclePath" startOffset="0%" textLength="218">
                  SCROLL DOWN • SCROLL DOWN •&nbsp;
                </textPath>
              </text>
            </svg>
            <span className="inline-flex items-center justify-center size-9 rounded-full bg-[var(--button)] text-[var(--button-text)] shadow-sm">
              <Mouse className="size-4" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>

      {/* Luminous violet horizon wave */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 w-full h-14 sm:h-20 opacity-55"
      >
        <defs>
          <linearGradient id="heroWave" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.14" />
            <stop offset="50%" stopColor="var(--button)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.14" />
          </linearGradient>
        </defs>
        <path
          d="M0,78 C240,18 480,108 720,56 C960,4 1200,92 1440,36 L1440,120 L0,120 Z"
          fill="url(#heroWave)"
        />
        <path
          d="M0,78 C240,18 480,108 720,56 C960,4 1200,92 1440,36"
          fill="none"
          stroke="var(--accent-bright)"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
      </svg>
    </section>
  );
}
