export function LoadingState({ label = 'Synchronizing continuity layer...' }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center gap-3 rounded-lg border border-[#F4F1EB]/10 bg-[#29262D]/60 px-4 py-3"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF9138] opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF9138]" />
      </span>
      <span className="font-mono text-xs tracking-wider text-[#A6A3AB]">{label}</span>
    </div>
  );
}

export function SkeletonBlock({ className = 'h-24 w-full' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-lg bg-[#29262D]/70 border border-[#F4F1EB]/5 ${className}`}
    />
  );
}
