import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Award,
  Bike,
  Briefcase,
  Compass,
  Download,
  ExternalLink,
  Eye,
  GraduationCap,
  Headphones,
  MapPin,
  Users,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  LEADERSHIP,
  PERSONAL_NOTE,
  SITE_META,
} from '../data/portfolio';

export default function Journey() {
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    if (!activeCert) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveCert(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeCert]);

  return (
    <section
      id="journey"
      className="mx-auto w-[min(100%-2rem,76rem)] py-14 md:py-22 border-t border-[var(--line)]"
    >
      <p className="text-xs sm:text-sm font-bold tracking-[0.12em] uppercase text-[var(--accent-bright)] mb-2">
        Education &amp; leadership
      </p>
      <h2 className="heading-section text-[var(--text)] mb-9">
        My journey<span className="text-[var(--accent-bright)]">.</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Education */}
        <article className="panel-card card-lift rounded-3xl border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)]/60 p-5 sm:p-8">
          <div className="flex items-center gap-3 mb-5">
            <span
              className="inline-flex items-center justify-center size-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-bright)]"
              aria-hidden="true"
            >
              <GraduationCap className="size-5" />
            </span>
            <h3 className="heading-sub text-[var(--text)] m-0">Education</h3>
          </div>

          <ol className="list-none pl-4 m-0 border-l border-[var(--line)] space-y-5">
            {EDUCATION.map((item) => (
              <li key={item.degree} className="relative">
                <span
                  className="absolute -left-[1.3rem] top-2 size-2 rounded-full bg-[var(--accent-bright)]"
                  aria-hidden="true"
                />
                <p className="text-xs font-bold tracking-wider uppercase text-[var(--accent-bright)] m-0">
                  {item.period}
                </p>
                <h4 className="mt-1 text-lg font-bold text-[var(--text)] mb-0.5">{item.degree}</h4>
                <p className="text-sm font-semibold text-[var(--text)] m-0">{item.institution}</p>
                <p className="mt-1 text-sm text-[var(--muted)] m-0">{item.detail}</p>
              </li>
            ))}
          </ol>
        </article>

        {/* Leadership & experience */}
        <article className="panel-card card-lift rounded-3xl border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)]/60 p-5 sm:p-8">
          <div className="flex items-center gap-3 mb-5">
            <span
              className="inline-flex items-center justify-center size-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-bright)]"
              aria-hidden="true"
            >
              <Users className="size-5" />
            </span>
            <h3 className="heading-sub text-[var(--text)] m-0">Leadership &amp; experience</h3>
          </div>

          <ol className="list-none pl-4 m-0 border-l border-[var(--line)] space-y-5">
            {LEADERSHIP.map((item) => (
              <li key={item.role} className="relative">
                <span
                  className="absolute -left-[1.3rem] top-2 size-2 rounded-full bg-[var(--accent-bright)]"
                  aria-hidden="true"
                />
                <p className="text-xs font-bold tracking-wider uppercase text-[var(--accent-bright)] m-0">
                  {item.period}
                </p>
                <h4 className="mt-1 text-lg font-bold text-[var(--text)] mb-0.5">{item.role}</h4>
                <p className="mt-1 text-sm text-[var(--muted)] m-0">{item.detail}</p>
              </li>
            ))}
          </ol>
        </article>

        {/* Certifications */}
        <article className="panel-card card-lift rounded-3xl border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)]/60 p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2.5 mb-5">
            <div className="flex items-center gap-3 min-w-0">
              <span
                className="inline-flex items-center justify-center size-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-bright)] shrink-0"
                aria-hidden="true"
              >
                <Award className="size-5" />
              </span>
              <h3 className="heading-sub text-[var(--text)] m-0">Certifications &amp; activities</h3>
            </div>
            <span className="text-xs font-bold tracking-wider uppercase text-[var(--accent-bright)] bg-[var(--accent-soft)] px-2.5 py-1 rounded-full shrink-0">
              {CERTIFICATIONS.length} Verified
            </span>
          </div>

          <ul className="list-none p-0 m-0 space-y-2.5">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.id}>
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  className="group w-full flex items-center justify-between gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-3 rounded-2xl border border-[var(--line)]/75 bg-[var(--canvas)]/60 hover:border-[var(--accent)]/75 hover:bg-[var(--accent-soft)]/50 transition-all text-left cursor-pointer"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span
                      className="mt-2 size-2 rounded-full bg-[var(--accent-bright)] shrink-0"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-sm sm:text-[0.95rem] font-semibold text-[var(--text)] group-hover:text-[var(--accent-bright)] transition-colors leading-snug m-0">
                        {cert.title}
                      </p>
                      <p className="text-xs text-[var(--muted)] mt-0.5 mb-0">
                        {cert.issuer} · {cert.date}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold bg-[var(--accent-soft)] text-[var(--accent-bright)] group-hover:bg-[var(--accent)] group-hover:text-white transition-colors">
                    <Eye className="size-3.5" aria-hidden="true" />
                    <span>View</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </article>

        {/* Beyond technology */}
        <article className="panel-card card-lift rounded-3xl border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)]/60 p-5 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <span
                className="inline-flex items-center justify-center size-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-bright)]"
                aria-hidden="true"
              >
                <Compass className="size-5" />
              </span>
              <h3 className="heading-sub text-[var(--text)] m-0">Beyond technology</h3>
            </div>

            <p className="text-base text-[var(--muted)] leading-relaxed m-0">{PERSONAL_NOTE}</p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {[
                { label: 'Cycling', Icon: Bike },
                { label: 'Music', Icon: Headphones },
                { label: 'Travelling', Icon: MapPin },
              ].map(({ label, Icon }, idx) => (
                <div
                  key={label}
                  className={`flex items-center gap-2.5 px-3.5 py-3 rounded-2xl border border-[var(--line)]/75 bg-[var(--canvas)]/60 ${
                    idx === 2 ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <span
                    className="inline-flex items-center justify-center size-8 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-bright)] shrink-0"
                    aria-hidden="true"
                  >
                    <Icon className="size-4" />
                  </span>
                  <span className="text-sm font-semibold text-[var(--text)]">{label}</span>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-3 px-4 py-3.5 rounded-2xl border border-[var(--line)]/75 bg-[var(--canvas)]/60">
              <span
                className="inline-flex items-center justify-center size-9 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-bright)] shrink-0 mt-0.5"
                aria-hidden="true"
              >
                <Briefcase className="size-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-wider uppercase text-[var(--accent-bright)] m-0">
                  Current availability
                </p>
                <p className="text-sm font-semibold text-[var(--text)] mt-0.5 mb-0">
                  {SITE_META.availability}
                </p>
                <p className="text-xs text-[var(--muted)] mt-0.5 mb-0">
                  {SITE_META.location} · {SITE_META.universityBadge}
                </p>
              </div>
            </div>
          </div>

          <a
            href={SITE_META.resumeUrl}
            download="Faiz_Alam_Ansari_Resume.pdf"
            className="group flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border border-[var(--accent)]/40 bg-[var(--accent-soft)]/55 hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] transition-all no-underline"
          >
            <span className="inline-flex items-center gap-2.5 font-semibold text-sm sm:text-base text-[var(--accent-bright)]">
              <Download className="size-4 shrink-0" aria-hidden="true" />
              <span>Download full résumé (PDF)</span>
            </span>
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--accent)] text-white shrink-0">
              PDF
            </span>
          </a>
        </article>
      </div>

      {activeCert &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-dialog-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
            onClick={() => setActiveCert(null)}
          >
            <div
              className="relative w-full max-w-4xl rounded-2xl border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] shadow-2xl overflow-hidden"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 px-4 py-3.5 sm:px-5 sm:py-4 border-b border-[var(--line)]">
                <div className="flex items-start justify-between gap-3 min-w-0">
                  <div className="min-w-0">
                    <h4
                      id="certificate-dialog-title"
                      className="text-sm sm:text-lg font-bold text-[var(--text)] leading-snug m-0"
                    >
                      {activeCert.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[var(--muted)] mt-1 mb-0">
                      {activeCert.issuer} · {activeCert.date}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveCert(null)}
                    aria-label="Close certificate preview"
                    className="sm:hidden inline-flex items-center justify-center size-9 shrink-0 rounded-full border border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--text)] hover:border-[var(--accent)] cursor-pointer"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={activeCert.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 min-h-9 rounded-full border border-[var(--line)] text-xs sm:text-sm font-semibold text-[var(--accent-bright)] no-underline hover:border-[var(--accent)]"
                  >
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                    <span>Open image</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveCert(null)}
                    aria-label="Close certificate preview"
                    className="hidden sm:inline-flex items-center justify-center size-9 rounded-full border border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--text)] hover:border-[var(--accent)] cursor-pointer"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="p-3 sm:p-5 bg-[var(--canvas)] flex items-center justify-center">
                <img
                  src={activeCert.image}
                  alt={`${activeCert.title} certificate`}
                  className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain bg-white shadow-md"
                />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
