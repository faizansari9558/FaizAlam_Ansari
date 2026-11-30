import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, Download, ExternalLink, Eye, FileText, Info, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';

export default function ProjectsPage({ onNavigate }) {
  const [activePrd, setActivePrd] = useState(null);

  useEffect(() => {
    if (!activePrd) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActivePrd(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePrd]);

  return (
    <div className="mx-auto w-[min(100%-2rem,76rem)] py-10 md:py-16">
      <div className="mb-8">
        <a
          href="/index.html#work"
          onClick={(e) => onNavigate(e, 'home', '#work')}
          className="inline-flex items-center gap-2 min-h-11 text-sm font-semibold text-[var(--accent-bright)] no-underline hover:underline underline-offset-4 mb-4"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>Back to selected work</span>
        </a>

        <p className="text-xs sm:text-sm font-bold tracking-[0.12em] uppercase text-[var(--accent-bright)] mb-2">
          Portfolio
        </p>
        <h1 id="main-heading" tabIndex={-1} className="heading-section text-[var(--text)] mb-5">
          Case studies<span className="text-[var(--accent-bright)]">.</span>
        </h1>

        <nav aria-label="Jump to case study" className="flex flex-wrap gap-2.5">
          {PROJECTS.map((project) => (
            <a
              key={project.id}
              href={`#${project.id}`}
              className="inline-flex items-center min-h-11 px-4 rounded-full border border-[var(--line)] bg-[var(--surface)] text-sm font-semibold text-[var(--text)] no-underline hover:border-[var(--accent-bright)] transition-colors"
            >
              {project.title}
            </a>
          ))}
        </nav>
      </div>

      <div className="space-y-8">
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            id={project.id}
            className="panel-card rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-9 lg:p-10"
          >
            <p className="text-xs font-bold tracking-[0.12em] uppercase text-[var(--accent-bright)]">
              {project.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-[-0.04em] text-[var(--text)]">
              {project.title}
            </h2>
            <p className="mt-1 text-base font-semibold text-[var(--text)]">{project.subtitle}</p>

            {project.image && (
              <figure className="mt-6 max-w-[48rem] m-0">
                <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[radial-gradient(ellipse_at_55%_45%,color-mix(in_oklab,var(--accent)_42%,#1c142d),#14101f_78%)] p-3 sm:p-5">
                  <img
                    src={project.image.src}
                    srcSet={project.image.srcSet || undefined}
                    sizes={project.image.sizes || '(max-width: 768px) 92vw, 740px'}
                    width={project.image.width}
                    height={project.image.height}
                    loading="lazy"
                    decoding="async"
                    alt={project.image.alt}
                    style={{ aspectRatio: `${project.image.width} / ${project.image.height}` }}
                    className="w-full h-auto object-contain rounded-lg shadow-lg"
                  />
                </div>
                <figcaption className="mt-2 text-xs sm:text-sm text-[var(--muted)]">
                  {project.image.caption}
                </figcaption>
              </figure>
            )}

            <div className="mt-7 grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-bold text-[var(--text)] mb-2">Problem</h3>
                <p className="text-[var(--muted)] leading-relaxed m-0">
                  {project.caseStudy.problem}
                </p>

                <h3 className="mt-6 text-lg font-bold text-[var(--text)] mb-2">My contribution</h3>
                <p className="text-[var(--muted)] leading-relaxed m-0">
                  {project.caseStudy.contribution}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[var(--text)] mb-2">Implemented features</h3>
                <ul className="pl-5 m-0 space-y-2 text-[var(--muted)] leading-relaxed">
                  {project.caseStudy.features.map((feature) => (
                    <li key={feature.slice(0, 28)}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>

            {project.caseStudy.prototypeNote && (
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] p-4 text-sm text-[var(--text)]">
                <Info className="size-4 mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <p className="m-0">{project.caseStudy.prototypeNote}</p>
              </div>
            )}

            <div className="mt-6 pt-5 border-t border-[var(--line)]">
              <h3 className="text-xs font-bold tracking-[0.12em] uppercase text-[var(--muted)] mb-3">
                Documented stack
              </h3>
              <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="px-3 py-1 rounded-full border border-[var(--line)] bg-[var(--surface-elevated)] text-xs sm:text-sm font-medium text-[var(--text)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {project.prd && (
              <div className="mt-5 pt-5 border-t border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <span
                    className="inline-flex items-center justify-center size-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-bright)] shrink-0"
                    aria-hidden="true"
                  >
                    <FileText className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold tracking-[0.12em] uppercase text-[var(--accent-bright)] m-0">
                      Project Required Document (PRD)
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-[var(--text)] mt-0.5 mb-0 truncate">
                      {project.prd.title}
                    </p>
                    <p className="text-xs text-[var(--muted)] mt-0.5 mb-0">{project.prd.pages}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActivePrd(project.prd)}
                    className="inline-flex items-center justify-center gap-2 min-h-10 px-4 py-2 rounded-full bg-[var(--accent-soft)] border border-[var(--accent)]/40 text-xs sm:text-sm font-semibold text-[var(--accent-bright)] hover:bg-[var(--accent)] hover:text-white transition-colors cursor-pointer"
                  >
                    <Eye className="size-4 shrink-0" aria-hidden="true" />
                    <span>View PRD</span>
                  </button>

                  <a
                    href={project.prd.url}
                    download={project.prd.downloadName}
                    className="inline-flex items-center justify-center gap-2 min-h-10 px-4 py-2 rounded-full border border-[var(--line)] bg-[var(--surface-elevated)] text-xs sm:text-sm font-semibold text-[var(--text)] no-underline hover:border-[var(--accent-bright)] transition-colors"
                  >
                    <Download className="size-4 text-[var(--accent-bright)] shrink-0" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>

      <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3">
        <a
          href="/index.html#work"
          onClick={(e) => onNavigate(e, 'home', '#work')}
          className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] font-semibold no-underline hover:border-[var(--accent-bright)] transition-colors"
        >
          <ArrowLeft className="size-4 text-[var(--accent-bright)]" aria-hidden="true" />
          <span>Back to selected work</span>
        </a>

        <a
          href="/index.html#contact"
          onClick={(e) => onNavigate(e, 'home', '#contact')}
          className="btn-primary inline-flex items-center justify-center min-h-11 px-6 py-2.5 rounded-full bg-[var(--button)] text-[var(--button-text)] font-bold no-underline hover:brightness-110 transition-all"
        >
          Get in touch
        </a>
      </div>

      {activePrd &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="prd-dialog-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm"
            onClick={() => setActivePrd(null)}
          >
            <div
              className="relative w-full max-w-5xl rounded-2xl border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] shadow-2xl overflow-hidden flex flex-col max-h-[92dvh]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3.5 sm:px-5 sm:py-4 border-b border-[var(--line)]">
                <div className="flex items-start justify-between gap-3 min-w-0">
                  <div className="min-w-0">
                    <h3
                      id="prd-dialog-title"
                      className="text-sm sm:text-lg font-bold text-[var(--text)] leading-snug m-0"
                    >
                      {activePrd.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--muted)] mt-0.5 mb-0">
                      {activePrd.pages}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActivePrd(null)}
                    aria-label="Close document preview"
                    className="sm:hidden inline-flex items-center justify-center size-9 shrink-0 rounded-full border border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--text)] hover:border-[var(--accent)] cursor-pointer"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <a
                    href={activePrd.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 min-h-9 rounded-full border border-[var(--line)] text-xs sm:text-sm font-semibold text-[var(--accent-bright)] no-underline hover:border-[var(--accent)]"
                  >
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                    <span>Open in tab</span>
                  </a>
                  <a
                    href={activePrd.url}
                    download={activePrd.downloadName}
                    className="inline-flex items-center gap-1.5 px-3 min-h-9 rounded-full bg-[var(--accent-soft)] border border-[var(--accent)]/40 text-xs sm:text-sm font-semibold text-[var(--accent-bright)] no-underline hover:bg-[var(--accent)] hover:text-white transition-colors"
                  >
                    <Download className="size-3.5" aria-hidden="true" />
                    <span>Download</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setActivePrd(null)}
                    aria-label="Close document preview"
                    className="hidden sm:inline-flex items-center justify-center size-9 rounded-full border border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--text)] hover:border-[var(--accent)] cursor-pointer"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="p-2.5 sm:p-4 bg-[var(--canvas)] flex-1 min-h-0 flex flex-col gap-2">
                <iframe
                  src={`${activePrd.url}#view=FitH`}
                  title={activePrd.title}
                  className="w-full h-[70dvh] sm:h-[75dvh] rounded-xl border border-[var(--line)] bg-white"
                />
                <p className="text-xs text-[var(--muted)] text-center m-0 sm:hidden">
                  On mobile browsers, tap <strong>Open in tab</strong> or <strong>Download</strong> if inline scrolling is limited.
                </p>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}

