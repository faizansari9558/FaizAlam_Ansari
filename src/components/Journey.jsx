import { Award, Compass, Download, GraduationCap, Users } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  LEADERSHIP,
  PERSONAL_NOTE,
  SITE_META,
} from '../data/portfolio';

export default function Journey() {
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
        <article className="panel-card card-lift rounded-3xl border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)]/60 p-7 sm:p-8">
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

        {/* Campus leadership */}
        <article className="panel-card card-lift rounded-3xl border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)]/60 p-7 sm:p-8">
          <div className="flex items-center gap-3 mb-5">
            <span
              className="inline-flex items-center justify-center size-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-bright)]"
              aria-hidden="true"
            >
              <Users className="size-5" />
            </span>
            <h3 className="heading-sub text-[var(--text)] m-0">Campus leadership</h3>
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
        <article className="panel-card card-lift rounded-3xl border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)]/60 p-7 sm:p-8">
          <div className="flex items-center gap-3 mb-4">
            <span
              className="inline-flex items-center justify-center size-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-bright)]"
              aria-hidden="true"
            >
              <Award className="size-5" />
            </span>
            <h3 className="heading-sub text-[var(--text)] m-0">Certifications &amp; activities</h3>
          </div>

          <ul className="pl-5 m-0 space-y-2.5 text-[var(--muted)]">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert} className="text-base">
                {cert}
              </li>
            ))}
          </ul>
        </article>

        {/* Beyond technology */}
        <article className="panel-card card-lift rounded-3xl border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)]/60 p-7 sm:p-8 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span
                className="inline-flex items-center justify-center size-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-bright)]"
                aria-hidden="true"
              >
                <Compass className="size-5" />
              </span>
              <h3 className="heading-sub text-[var(--text)] m-0">Beyond technology</h3>
            </div>
            <p className="text-base text-[var(--muted)] leading-relaxed m-0">{PERSONAL_NOTE}</p>
          </div>

          <div>
            <a
              href={SITE_META.resumeUrl}
              download="Faiz_Alam_Ansari_Resume.pdf"
              className="inline-flex items-center gap-2 min-h-11 font-semibold text-[var(--accent-bright)] no-underline hover:underline underline-offset-4"
            >
              <Download className="size-4" aria-hidden="true" />
              <span>Download full résumé (PDF)</span>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
