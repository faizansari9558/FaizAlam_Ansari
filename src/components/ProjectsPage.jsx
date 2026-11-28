import { ArrowLeft, Info } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';

export default function ProjectsPage({ onNavigate }) {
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
            <p className="text-xs font-bold tracking-[0.12em] uppercase text-[var(--accent)]">
              {project.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-[-0.04em] text-[var(--text)]">
              {project.title}
            </h2>
            <p className="mt-1 text-base font-semibold text-[var(--text)]">{project.subtitle}</p>

            {project.image && (
              <figure className="mt-6 max-w-[48rem] m-0">
                <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[radial-gradient(ellipse_at_55%_45%,#594087,#261b3e_78%)] p-3 sm:p-5">
                  <img
                    src={project.image.src}
                    srcSet={project.image.srcSet}
                    sizes="(max-width: 768px) 92vw, 740px"
                    width={project.image.width}
                    height={project.image.height}
                    loading="lazy"
                    decoding="async"
                    alt={project.image.alt}
                    className="w-full h-auto aspect-[1150/548] rounded-lg shadow-lg"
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
          </article>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href="/index.html#work"
          onClick={(e) => onNavigate(e, 'home', '#work')}
          className="inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] font-semibold no-underline hover:border-[var(--accent-bright)] transition-colors"
        >
          <ArrowLeft className="size-4 text-[var(--accent-bright)]" aria-hidden="true" />
          <span>Back to selected work</span>
        </a>

        <a
          href="/index.html#contact"
          onClick={(e) => onNavigate(e, 'home', '#contact')}
          className="btn-primary inline-flex items-center min-h-11 px-6 py-2.5 rounded-full bg-[var(--button)] text-[var(--button-text)] font-bold no-underline hover:brightness-110 transition-all"
        >
          Get in touch
        </a>
      </div>
    </div>
  );
}

