import { ArrowRight } from 'lucide-react';
import { PROFILE, type PageRoute } from '../data/portfolio';
import { ScrollCodeHeroCanvas } from '../components/ScrollCodeHeroCanvas';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <section
      aria-label="Home"
      style={{ minHeight: 'calc(100vh - 80px)' }}
      className="grid w-full grid-cols-1 items-center overflow-hidden bg-[#fafafa] md:grid-cols-[1.15fr_0.85fr] md:gap-4"
    >
      {/* Left column — left-aligned and vertically centered with generous left padding */}
      <div
        style={{ minHeight: 'calc(100vh - 80px)' }}
        className="flex flex-col items-start justify-center px-6 py-10 sm:px-10 md:py-12 md:pl-[10%] md:pr-2 lg:pl-[12%]"
      >
        <p
          style={{ fontSize: 'clamp(15px, 1.15vw, 18px)' }}
          className="font-mono font-normal tracking-[0.25em] text-[#737373]"
        >
          {PROFILE.greeting}
        </p>

        <h1
          style={{ fontSize: 'clamp(3.75rem, 6.2vw, 6.25rem)', lineHeight: 0.95 }}
          className="mt-4 font-display font-bold tracking-[0.02em] text-[#0a0a0a]"
        >
          {PROFILE.name}
        </h1>

        <div className="mt-8 space-y-3 border-l-2 border-[#0a0a0a] pl-6">
          <p
            style={{ fontSize: 'clamp(19px, 1.65vw, 26px)' }}
            className="font-medium leading-snug text-[#0a0a0a]"
          >
            {PROFILE.roleLine}
          </p>
          <p
            style={{ fontSize: 'clamp(17px, 1.45vw, 22px)' }}
            className="leading-snug text-[#525252]"
          >
            {PROFILE.academicLine}
          </p>
          <p
            style={{ fontSize: 'clamp(15px, 1.2vw, 18px)' }}
            className="font-mono tracking-[0.08em] text-[#0a0a0a]"
          >
            {PROFILE.cgpaLine}
          </p>
        </div>

        <div className="mt-10 flex w-full flex-wrap items-center gap-4 md:gap-5">
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="group inline-flex h-14 items-center justify-center gap-3 bg-[#0a0a0a] px-8 text-base font-medium tracking-wide text-[#fafafa] transition-opacity hover:opacity-85 lg:h-16 lg:px-10 lg:text-lg"
          >
            <span>View My Projects</span>
            <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex h-14 items-center justify-center border border-[#c8c8c8] bg-white px-8 text-base font-medium tracking-wide text-[#0a0a0a] transition-colors hover:border-[#0a0a0a] lg:h-16 lg:px-10 lg:text-lg"
          >
            Connect With Me
          </button>
        </div>
      </div>

      {/* Right column — static silhouette aligned bottom-right beside text, ONLY code scrolls */}
      <div
        style={{ height: 'calc(100vh - 80px)' }}
        className="flex w-full items-end justify-center px-4 md:self-end md:justify-end md:px-0"
      >
        <ScrollCodeHeroCanvas
          style={{ height: '84vh', maxHeight: '760px', width: 'auto' }}
          className="block max-w-full object-contain object-right-bottom"
        />
      </div>
    </section>
  );
}
