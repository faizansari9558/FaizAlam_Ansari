import { ArrowRight, Code2, Database, Download, Layers, Wrench } from 'lucide-react';
import { ABOUT_CONTENT, SKILL_GROUPS, SITE_META } from '../data/portfolio';

const ICONS = [Layers, Code2, Database, Wrench];

export default function AboutSkills() {
  const { secondaryPhoto } = ABOUT_CONTENT;

  return (
    <section id="about" className="mx-auto w-[min(100%-2rem,76rem)] py-14 md:py-22 border-t border-[var(--line)]">
      {/* Skills row inspired by reference 03 */}
      <div className="grid grid-cols-1 lg:grid-cols-[0.75fr_1.25fr] items-start gap-8 lg:gap-12 mb-16 md:mb-22">
        <div>
          <p className="text-xs sm:text-sm font-bold tracking-[0.12em] uppercase text-[var(--accent-bright)] mb-2">
            Technical stack
          </p>
          <h2 className="heading-sub text-[var(--text)] mb-3">
            Skills built around data &amp; dependable backends<span className="text-[var(--accent-bright)]">.</span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed mb-5 max-w-[42ch]">
            Grouped directly from my coursework, résumé, and implemented project architectures.
          </p>
          <a
            href={SITE_META.resumeUrl}
            download="Faiz_Alam_Ansari_Resume.pdf"
            className="inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-full border border-[var(--line)] bg-[var(--surface)] text-sm font-semibold text-[var(--text)] no-underline hover:border-[var(--accent-bright)] transition-colors"
          >
            <Download className="size-4 text-[var(--accent-bright)]" aria-hidden="true" />
            <span>Full résumé (PDF)</span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <article
                key={group.title}
                className="panel-card card-lift rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 hover:border-[var(--accent)]/60"
              >
                <span
                  className="inline-flex items-center justify-center size-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-bright)] mb-3.5"
                  aria-hidden="true"
                >
                  <Icon className="size-4" />
                </span>
                <h3 className="text-base font-bold text-[var(--text)] mb-2">{group.title}</h3>
                <ul className="list-none p-0 m-0 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="px-2.5 py-0.5 rounded-md bg-[var(--surface-elevated)] border border-[var(--line)] text-xs font-medium text-[var(--muted)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>

      {/* Editorial About split inspired by reference 03 */}
      <div className="grid grid-cols-1 lg:grid-cols-[0.76fr_1.24fr] items-center gap-10 lg:gap-14 pt-12 border-t border-[var(--line)]">
        <div className="relative mx-auto w-full max-w-[19.5rem] sm:max-w-[20.5rem] lg:max-w-none">
          <div
            className="absolute -inset-2 sm:-inset-3 translate-x-1.5 sm:translate-x-2.5 translate-y-1.5 sm:translate-y-2.5 rounded-[2rem] bg-[var(--accent-soft)] border border-[var(--line)] -z-10"
            aria-hidden="true"
          />
          <div className="overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] shadow-[0_24px_48px_-20px_rgba(10,6,22,0.45)]">
            <picture>
              <source srcSet="/assets/alternate-portrait.webp" type="image/webp" />
              <img
                src={secondaryPhoto.src}
                alt={secondaryPhoto.alt}
                width={secondaryPhoto.width}
                height={secondaryPhoto.height}
                loading="lazy"
                decoding="async"
                className="block w-full h-auto aspect-[3/4] object-cover object-[center_14%]"
              />
            </picture>
          </div>

          <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-4 sm:-right-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 shadow-lg">
            <p className="text-[0.7rem] font-bold tracking-wider uppercase text-[var(--accent-bright)] m-0">
              B.Sc. IT · BMIIT
            </p>
            <p className="text-sm font-extrabold text-[var(--text)] m-0">8.63 / 10 CGPA</p>
          </div>
        </div>

        <div>
          <p className="text-xs sm:text-sm font-bold tracking-[0.12em] uppercase text-[var(--accent-bright)] mb-2">
            {ABOUT_CONTENT.eyebrow}
          </p>
          <h2 className="heading-section text-[var(--text)] mb-5">
            {ABOUT_CONTENT.heading}
            <span className="text-[var(--accent-bright)]">.</span>
          </h2>

          <div className="space-y-4 text-base sm:text-[1.05rem] text-[var(--muted)] leading-relaxed max-w-[64ch]">
            {ABOUT_CONTENT.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-7 pt-6 border-t border-[var(--line)] grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div>
              <p className="text-base sm:text-lg font-extrabold text-[var(--text)] m-0">M.Sc. CS</p>
              <p className="text-xs sm:text-sm text-[var(--muted)] m-0">MIT-WPU, Pune (2026–28)</p>
            </div>
            <div>
              <p className="text-base sm:text-lg font-extrabold text-[var(--text)] m-0">8.63 CGPA</p>
              <p className="text-xs sm:text-sm text-[var(--muted)] m-0">B.Sc. IT, Uka Tarsadia</p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-base sm:text-lg font-extrabold text-[var(--text)] m-0">General Secretary</p>
              <p className="text-xs sm:text-sm text-[var(--muted)] m-0">BMIIT Campus Leadership</p>
            </div>
          </div>

          <div className="mt-7">
            <a
              href="#contact"
              className="btn-primary inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded-full bg-[var(--button)] text-[var(--button-text)] text-sm font-bold no-underline hover:brightness-110 transition-all"
            >
              <span>Let’s work together</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
