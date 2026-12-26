import { Button, DisplayHeading } from '../ui';
import { HeroCenterpiece } from '../hero/HeroCenterpiece';

export function HeroSection({ onOpenCreateTwin }: { onOpenCreateTwin: () => void }) {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#18171B] pt-24 pb-8 vizhi-hero-glow"
    >
      <div className="mx-auto grid w-full max-w-[1380px] flex-1 grid-cols-1 items-center gap-8 px-6 sm:px-10 lg:grid-cols-12 lg:gap-4 lg:px-16">
        {/* Left column: Oversized Barlow Condensed hero headline */}
        <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-4 z-20">
          <DisplayHeading className="text-[clamp(3.25rem,6.5vw,5.75rem)]">
            <span className="block">WHAT HAPPENS</span>
            <span className="block text-[#FF9138]">TO EVERYTHING</span>
            <span className="block">ONLY YOU KNOW?</span>
          </DisplayHeading>

          {/* Bottom-left architectural micro-descriptor matching reference layout */}
          <div className="mt-8 lg:mt-16 flex items-stretch gap-3.5">
            <span className="w-[2px] bg-[#FF9138]/80" aria-hidden="true" />
            <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] leading-relaxed text-[#A6A3AB]">
              <p>HUMAN DIGITAL TWIN</p>
              <p>FOR OPERATIONAL CONTINUITY</p>
              <p>AND DIGITAL INHERITANCE</p>
            </div>
          </div>
        </div>

        {/* Center column: Metallic human centerpiece + Three.js R3F orbital stage */}
        <div className="order-1 flex items-center justify-center lg:order-2 lg:col-span-4">
          <HeroCenterpiece />
        </div>

        {/* Right column: Supporting headline, description, dual CTAs, tagline */}
        <div className="order-3 flex flex-col justify-center lg:col-span-4 lg:pl-6 z-20">
          <div className="mb-5 h-[2px] w-8 bg-[#FF9138]" aria-hidden="true" />

          <h2 className="font-sans text-2xl sm:text-3xl font-semibold leading-tight tracking-[-0.015em] text-[#F4F1EB]">
            Protect more than a life.
            <br />
            Preserve a legacy.
          </h2>

          <p className="mt-4 max-w-md font-sans text-sm sm:text-base leading-relaxed text-[#A6A3AB]">
            An intelligent human digital twin that preserves knowledge, responsibilities and
            approved decisions, helping families and businesses prepare for life&apos;s
            uncertainties.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Button variant="primary" size="md" withArrow onClick={onOpenCreateTwin}>
              Create Your Digital Twin
            </Button>
            <Button variant="secondary" size="md" href="#layers">
              Explore the Technology
            </Button>
          </div>

          <p className="mt-6 font-mono text-xs tracking-[0.16em] text-[#FF9138]/90">
            Insure the knowledge. Preserve the future.
          </p>
        </div>
      </div>

      {/* Curved luminous horizon and SCROLL indicator matching reference */}
      <div className="relative mx-auto mt-6 w-full max-w-[1380px] px-6 sm:px-10 lg:px-16">
        <div className="vizhi-horizon-arc mx-auto h-10 w-[85%] rounded-t-[100%]" aria-hidden="true" />
        <a
          href="#problem"
          className="group -mt-4 flex flex-col items-center gap-2 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF9138]"
        >
          <span className="font-mono text-[10px] tracking-[0.35em] text-[#A6A3AB] group-hover:text-[#FF9138] transition-colors">
            SCROLL
          </span>
          <span className="h-5 w-px bg-[#F4F1EB]/40 group-hover:bg-[#FF9138] transition-colors" />
        </a>
      </div>
    </section>
  );
}
