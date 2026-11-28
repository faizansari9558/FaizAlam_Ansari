import { ArrowUp, Download, Mail, MapPin } from 'lucide-react';
import { SITE_META } from '../data/portfolio';
import { GitHubMark, LinkedInMark } from './SocialMarks';

export default function Footer({ activePage, onNavigate }) {
  const navLinks = [
    {
      label: 'Overview',
      page: 'home',
      hash: '#top',
      href: activePage === 'projects' ? '/index.html#top' : '#top',
    },
    {
      label: 'Work',
      page: 'home',
      hash: '#work',
      href: activePage === 'projects' ? '/index.html#work' : '#work',
    },
    {
      label: 'Case studies',
      page: 'projects',
      hash: '',
      href: '/projects.html',
    },
    {
      label: 'About',
      page: 'home',
      hash: '#about',
      href: activePage === 'projects' ? '/index.html#about' : '#about',
    },
    {
      label: 'Journey',
      page: 'home',
      hash: '#journey',
      href: activePage === 'projects' ? '/index.html#journey' : '#journey',
    },
    {
      label: 'Contact',
      page: 'home',
      hash: '#contact',
      href: activePage === 'projects' ? '/index.html#contact' : '#contact',
    },
  ];

  const handleBackToTop = (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 mt-8 border-t border-[var(--line)] bg-[var(--surface)]/85 backdrop-blur-md overflow-hidden">
      {/* Subtle purple ambient glow along the top curve */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 h-44 bg-[radial-gradient(ellipse_65%_70%_at_50%_0%,color-mix(in_oklab,var(--accent)_22%,transparent),transparent_72%)]"
      />

      <div className="relative mx-auto w-[min(100%-2rem,76rem)] pt-11 pb-7">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Brand summary */}
          <div className="md:col-span-5 space-y-3">
            <a
              href={activePage === 'projects' ? '/index.html#top' : '#top'}
              onClick={(e) => onNavigate(e, 'home', '#top')}
              className="inline-flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-2xl font-black tracking-[-0.08em] text-[var(--text)] no-underline"
            >
              <span>
                {SITE_META.brandMark}
                <span className="text-[var(--accent-bright)]">.</span>
              </span>
              <span className="text-lg font-extrabold tracking-tight">
                {SITE_META.name}
              </span>
            </a>

            <p className="text-sm font-semibold text-[var(--accent-bright)] m-0">
              {SITE_META.role} · {SITE_META.subRole}
            </p>

            <p className="text-sm text-[var(--muted)] leading-relaxed max-w-[40ch] m-0">
              Building dependable web applications around structured data, clean APIs, and
              practical workflows.
            </p>

            <div className="pt-1 inline-flex items-center gap-2 text-xs font-semibold text-[var(--muted)] px-3 py-1.5 rounded-full border border-[var(--line)] bg-[var(--canvas)]/70">
              <MapPin className="size-3.5 text-[var(--accent-bright)] shrink-0" aria-hidden="true" />
              <span>
                {SITE_META.location} · {SITE_META.availability}
              </span>
            </div>
          </div>

          {/* Navigation links */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-bold tracking-[0.12em] uppercase text-[var(--accent-bright)] m-0">
              Explore
            </p>
            <ul className="list-none p-0 m-0 grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-1.5">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => onNavigate(e, item.page, item.hash)}
                    className="inline-flex items-center min-h-9 text-sm font-medium text-[var(--muted)] hover:text-[var(--accent-bright)] no-underline hover:underline underline-offset-4 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & direct actions */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-bold tracking-[0.12em] uppercase text-[var(--accent-bright)] m-0">
              Connect
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 min-h-11 px-3.5 py-2 rounded-2xl border border-[var(--line)] bg-[var(--canvas)]/65 text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)]/70 hover:text-[var(--accent-bright)] no-underline transition-colors"
              >
                <GitHubMark />
                <span>GitHub</span>
              </a>

              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 min-h-11 px-3.5 py-2 rounded-2xl border border-[var(--line)] bg-[var(--canvas)]/65 text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)]/70 hover:text-[var(--accent-bright)] no-underline transition-colors"
              >
                <LinkedInMark />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${SITE_META.email}`}
                className="inline-flex items-center gap-2 min-h-11 px-3.5 py-2 rounded-2xl border border-[var(--line)] bg-[var(--canvas)]/65 text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)]/70 hover:text-[var(--accent-bright)] no-underline transition-colors"
              >
                <Mail className="size-4 shrink-0 text-[var(--accent-bright)]" aria-hidden="true" />
                <span>Email</span>
              </a>

              <a
                href={SITE_META.resumeUrl}
                download="Faiz_Alam_Ansari_Resume.pdf"
                className="inline-flex items-center gap-2 min-h-11 px-3.5 py-2 rounded-2xl border border-[var(--accent)]/40 bg-[var(--accent-soft)]/55 text-sm font-semibold text-[var(--accent-bright)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] no-underline transition-colors"
              >
                <Download className="size-4 shrink-0" aria-hidden="true" />
                <span>Résumé</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--line)]/75 flex flex-wrap items-center justify-between gap-4 text-sm text-[var(--muted)]">
          <span>{SITE_META.copyright}</span>

          <a
            href="#top"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-1.5 min-h-10 px-4 py-1.5 rounded-full border border-[var(--line)] bg-[var(--canvas)]/70 text-xs sm:text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent-bright)] no-underline transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

