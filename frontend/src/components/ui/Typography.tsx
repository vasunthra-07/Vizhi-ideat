import type { ReactNode } from 'react';

export function Eyebrow({
  children,
  accent = 'amber',
  className = '',
}: {
  children: ReactNode;
  accent?: 'amber' | 'violet' | 'muted';
  className?: string;
}) {
  const color =
    accent === 'amber'
      ? 'text-[#FF9138]'
      : accent === 'violet'
        ? 'text-[#7864E8]'
        : 'text-[#A6A3AB]';

  return (
    <div className={`inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] ${color} ${className}`}>
      <span className="h-px w-6 bg-current opacity-80" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

export function DisplayHeading({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h1
      className={`font-display font-bold uppercase tracking-[-0.02em] leading-[0.88] text-[#F4F1EB] ${className}`}
    >
      {children}
    </h1>
  );
}

export function SectionHeading({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`font-display font-bold uppercase tracking-[-0.015em] leading-[0.94] text-[clamp(2.5rem,5.5vw,5.25rem)] text-[#F4F1EB] ${className}`}
    >
      {children}
    </h2>
  );
}

export function BodyText({
  children,
  muted = false,
  className = '',
}: {
  children: ReactNode;
  muted?: boolean;
  className?: string;
}) {
  return (
    <p
      className={`font-sans text-base sm:text-lg leading-relaxed ${muted ? 'text-[#A6A3AB]' : 'text-[#F4F1EB]/90'} ${className}`}
    >
      {children}
    </p>
  );
}

export function MonoMeta({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`font-mono text-xs tracking-wider text-[#A6A3AB] ${className}`}>
      {children}
    </span>
  );
}
