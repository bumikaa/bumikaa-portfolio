import { ArrowRight } from 'lucide-react';
import { EXPERIENCES, PROFILE, type PageRoute } from '../data/portfolio';
import { Reveal } from '../components/Reveal';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="mx-auto max-w-5xl px-6 pb-24 pt-28 md:px-10 md:pb-32 md:pt-36">
      <Reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-subtle">About</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          {PROFILE.name}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-[17px]">
          {PROFILE.aboutIntro}
        </p>
      </Reveal>

      {/* Education */}
      <Reveal delay={0.05} className="mt-16 border-t border-hairline pt-12">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">
              Education
            </h2>
          </div>
          <div className="space-y-6 md:col-span-8">
            <p className="text-[15px] leading-[1.75] text-ink/90">
              {PROFILE.academicBackground}
            </p>
            <div className="flex items-center border border-hairline bg-white px-6 py-5">
              <img
                src={PROFILE.universityLogo}
                alt="KL University (Deemed to be University)"
                className="h-12 w-auto object-contain mix-blend-multiply sm:h-14"
              />
            </div>
            <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-3">
              <div className="bg-[#fafafa] p-5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-subtle">
                  Institution
                </p>
                <p className="mt-2 font-display text-lg font-medium text-ink">
                  {PROFILE.university}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{PROFILE.degree}</p>
              </div>
              <div className="bg-[#fafafa] p-5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-subtle">
                  Duration
                </p>
                <p className="mt-2 font-display text-lg font-medium text-ink">
                  {PROFILE.period}
                </p>
              </div>
              <div className="bg-[#fafafa] p-5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-subtle">
                  CGPA
                </p>
                <p className="mt-2 font-display text-lg font-medium text-ink">
                  {PROFILE.cgpa}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Experience */}
      <Reveal delay={0.08} className="mt-16 border-t border-hairline pt-12">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">
              Experience
            </h2>
          </div>
          <div className="space-y-8 md:col-span-8">
            {EXPERIENCES.map((exp) => (
              <article
                key={exp.role}
                className="flex flex-col gap-5 border-l border-ink pl-6 sm:flex-row sm:items-start"
              >
                {exp.logoSrc ? (
                  <img
                    src={exp.logoSrc}
                    alt={exp.logoAlt || exp.organization}
                    className="h-16 w-16 shrink-0 object-contain mix-blend-multiply"
                  />
                ) : null}
                <div>
                  <h3 className="font-display text-xl font-medium text-ink">{exp.role}</h3>
                  <p className="mt-1 text-sm text-subtle">{exp.organization}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{exp.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Technical Interests */}
      <Reveal delay={0.1} className="mt-16 border-t border-hairline pt-12">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">
              Interests
            </h2>
          </div>
          <div className="md:col-span-8">
            <div className="flex flex-wrap gap-2.5">
              {PROFILE.technicalInterests.map((interest) => (
                <span
                  key={interest}
                  className="border border-hairline bg-white px-4 py-2 text-sm text-ink transition-colors hover:border-ink"
                >
                  {interest}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="group inline-flex items-center gap-2 bg-ink px-5 py-3 text-xs font-medium tracking-wider text-[#fafafa] transition-opacity hover:opacity-85"
              >
                View Projects
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('credentials')}
                className="inline-flex items-center border border-hairline bg-white px-5 py-3 text-xs font-medium tracking-wider text-ink transition-colors hover:border-ink"
              >
                View Credentials
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
