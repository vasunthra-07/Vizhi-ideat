import { Button, Eyebrow, SectionHeading } from '../ui';

export function FinalCtaSection({ onOpenCreateTwin }: { onOpenCreateTwin: () => void }) {
  return (
    <section
      id="cta"
      className="relative overflow-hidden border-t border-[#F4F1EB]/10 bg-[#18171B] py-28 sm:py-36 lg:py-44"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 65% at 50% 80%, rgba(255,145,56,0.2) 0%, rgba(120,100,232,0.12) 42%, rgba(24,23,27,0) 76%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-6 text-center sm:px-10">
        <div className="flex justify-center">
          <Eyebrow accent="amber">10 · Preserve Continuity</Eyebrow>
        </div>

        <SectionHeading className="mt-6 text-[clamp(3rem,7vw,6.25rem)]">
          PROTECT MORE THAN A LIFE. <span className="text-[#FF9138]">PRESERVE A LEGACY.</span>
        </SectionHeading>

        <p className="mx-auto mt-6 max-w-2xl font-sans text-base sm:text-lg leading-relaxed text-[#A6A3AB]">
          Transform conventional financial protection into an active, human-authorized continuity
          ecosystem—ensuring the people you trust never have to navigate critical operations in the
          dark.
        </p>

        <p className="mt-6 font-mono text-xs uppercase tracking-[0.22em] text-[#FF9138]">
          Insure the knowledge. Preserve the future.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button variant="primary" size="lg" withArrow onClick={onOpenCreateTwin}>
            Create Your Digital Twin
          </Button>
          <Button variant="secondary" size="lg" href="#layers">
            Explore the Technology
          </Button>
        </div>
      </div>
    </section>
  );
}
