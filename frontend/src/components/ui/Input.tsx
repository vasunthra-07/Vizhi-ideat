import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
}

export function Input({ label, hint, id, className = '', ...props }: InputProps) {
  return (
    <label htmlFor={id} className="block space-y-2">
      {label && (
        <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#A6A3AB]">
          {label}
        </span>
      )}
      <input
        id={id}
        className={`w-full rounded-lg border border-[#F4F1EB]/15 bg-[#29262D]/80 px-4 py-3 font-sans text-sm text-[#F4F1EB] placeholder:text-[#A6A3AB]/60 focus:border-[#FF9138] focus:outline-none transition-colors ${className}`}
        {...props}
      />
      {hint && <span className="block font-mono text-[11px] text-[#A6A3AB]/80">{hint}</span>}
    </label>
  );
}

export interface SegmentedOption<T extends string | number> {
  label: string;
  value: T;
  meta?: string;
}

export function SegmentedTabs<T extends string | number>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-flex flex-wrap gap-1 rounded-full border border-[#F4F1EB]/15 bg-[#29262D]/70 p-1"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={String(opt.value)}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={`rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
              active
                ? 'bg-[#FF9138] text-[#18171B] font-semibold'
                : 'text-[#A6A3AB] hover:text-[#F4F1EB]'
            }`}
          >
            {opt.label}
            {opt.meta ? <span className="ml-1.5 opacity-75">{opt.meta}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
