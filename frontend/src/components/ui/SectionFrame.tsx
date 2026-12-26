import { useRef, type ReactNode } from 'react';
import { VIZHI_SPACING, useEditorialReveal } from '../../design-system';

interface SectionFrameProps {
  id: string;
  indexNumber: string;
  eyebrow?: string;
  surface?: 'primary' | 'secondary';
  children: ReactNode;
  className?: string;
}

export function SectionFrame({
  id,
  indexNumber,
  eyebrow,
  surface = 'primary',
  children,
  className = '',
}: SectionFrameProps) {
  const sectionRef = useRef<HTMLElement>(null);
  useEditorialReveal(sectionRef);

  const bgClass = surface === 'secondary' ? 'bg-[#29262D]/35' : 'bg-[#18171B]';

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`relative border-t border-[#F4F1EB]/10 ${bgClass} ${VIZHI_SPACING.sectionY} ${className}`}
    >
      <div className={`${VIZHI_SPACING.maxContainer} ${VIZHI_SPACING.containerX}`}>
        <div className="mb-12 sm:mb-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs tracking-[0.22em] text-[#FF9138]">{indexNumber}</span>
            {eyebrow && (
              <>
                <span className="h-px w-8 bg-[#F4F1EB]/20" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A6A3AB]">
                  {eyebrow}
                </span>
              </>
            )}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
