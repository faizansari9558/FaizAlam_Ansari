import { ArrowUpRight, FileText } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';

export default function SelectedWork({ onNavigate }) {
  const featured = PROJECTS.find((p) => p.featured) || PROJECTS[0];
  const secondary = PROJECTS.filter((p) => p.id !== featured.id && !p.caseStudyOnly);

  return (
    <section
      id="work"
      className="mx-auto w-[min(100%-2rem,76rem)] py-14 md:py-22"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
        <div>
          <p className="text-xs sm:text-sm font-bold tracking-[0.12em] uppercase text-[var(--accent-bright)] mb-2">
            Portfolio
          </p>
          <h2 className="heading-section text-[var(--text)] m-0">
            Selected work<span className="text-[var(--accent-bright)]">.</span>
          </h2>
        </div>

        <a
          href="/projects.html"
          onClick={(e) => onNavigate(e, 'projects', '')}
          className="inline-flex items-center gap-1.5 min-h-11 px-4 rounded-full border border-[var(--line)] bg-[var(--surface)] text-sm font-semibold text-[var(--text)] no-underline hover:border-[var(--accent-bright)] transition-colors"
        >
          <span>View all case studies</span>
          <ArrowUpRight className="size-4 text-[var(--accent-bright)]" aria-hidden="true" />
        </a>
      </div>

      {/* Featured project: EduPredict */}
      <article className="panel-card card-lift overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)]/60 grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="p-5 sm:p-9 lg:p-10 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs font-bold tracking-[0.12em] uppercase text-[var(--accent-bright)]">
              {featured.eyebrow}
            </p>
            <h3 className="mt-2 text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-[-0.04em] text-[var(--text)] leading-tight">
              {featured.title}
            </h3>
            <p className="mt-1 text-sm font-semibold text-[var(--text)]">
              {featured.subtitle}
            </p>
            <p className="mt-3 text-[var(--muted)] leading-relaxed">{featured.summary}</p>
            <p className="mt-3 text-sm text-[var(--muted)] border-l-2 border-[var(--accent-bright)] pl-3">
              Team project led by Faiz. Its placement-readiness feature is a prototype trained on
              generated data that still needs institutional validation.
            </p>
          </div>

          <div>
            <ul className="flex flex-wrap gap-2 list-none p-0 m-0 mb-6">
              {featured.stack.map((tech) => (
                <li
                  key={tech}
                  className="px-3 py-1 rounded-full border border-[var(--line)] bg-[var(--surface-elevated)] text-xs sm:text-sm font-medium text-[var(--text)]"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`/projects.html#${featured.id}`}
                onClick={(e) => onNavigate(e, 'projects', `#${featured.id}`)}
                className="inline-flex items-center gap-2 min-h-11 px-5 py-2 rounded-full border border-[var(--line)] bg-[var(--surface-elevated)] text-sm text-[var(--text)] font-semibold no-underline hover:border-[var(--accent-bright)] transition-colors"
              >
                <span>Read case study</span>
                <ArrowUpRight className="size-4 text-[var(--accent-bright)]" aria-hidden="true" />
              </a>

              {featured.prd && (
                <a
                  href={featured.prd.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-11 px-4 py-2 rounded-full border border-[var(--accent)]/35 bg-[var(--accent-soft)]/50 text-sm font-semibold text-[var(--accent-bright)] no-underline hover:border-[var(--accent)] transition-colors"
                >
                  <FileText className="size-4" aria-hidden="true" />
                  <span>View PRD</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center p-4 sm:p-8 lg:p-10 bg-[radial-gradient(ellipse_at_55%_45%,color-mix(in_oklab,var(--accent)_42%,#1c142d),#14101f_78%)]">
          <img
            src={featured.image.src}
            srcSet={featured.image.srcSet}
            sizes={featured.image.sizes}
            width={featured.image.width}
            height={featured.image.height}
            loading="lazy"
            decoding="async"
            alt={featured.image.alt}
            className="w-full h-auto aspect-[1150/548] rounded-xl shadow-[0_20px_44px_rgba(10,5,22,0.55)] border border-white/15"
          />
        </div>
      </article>

      {/* Secondary projects: EduVault & Railway Ticket Booking */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {secondary.map((project) => (
          <article
            key={project.id}
            className="panel-card card-lift rounded-3xl border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)]/60 p-5 sm:p-8 flex flex-col justify-between gap-5"
          >
            <div>
              <p className="text-xs font-bold tracking-[0.12em] uppercase text-[var(--accent-bright)]">
                {project.eyebrow}
              </p>
              <h3 className="mt-2 heading-sub text-[var(--text)]">{project.title}</h3>
              <p className="mt-1 text-sm font-semibold text-[var(--text)]">{project.subtitle}</p>
              <p className="mt-3 text-[var(--muted)] leading-relaxed">{project.summary}</p>
            </div>

            <div>
              <ul className="flex flex-wrap gap-2 list-none p-0 m-0 mb-5">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="px-3 py-1 rounded-full border border-[var(--line)] bg-[var(--surface-elevated)] text-xs sm:text-sm font-medium text-[var(--text)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href={`/projects.html#${project.id}`}
                  onClick={(e) => onNavigate(e, 'projects', `#${project.id}`)}
                  className="inline-flex items-center gap-1.5 min-h-11 font-semibold text-[var(--accent-bright)] no-underline hover:underline underline-offset-4"
                >
                  <span>Read {project.title} case study</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>

                {project.prd && (
                  <a
                    href={project.prd.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-11 text-sm font-semibold text-[var(--muted)] hover:text-[var(--accent-bright)] no-underline hover:underline underline-offset-4"
                  >
                    <FileText className="size-4" aria-hidden="true" />
                    <span>View PRD</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
