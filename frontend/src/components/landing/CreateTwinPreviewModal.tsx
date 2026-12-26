import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowUpRight, Shield } from 'lucide-react';
import { Button } from '../ui';

export function CreateTwinPreviewModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="twin-preview-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl border border-[#F4F1EB]/20 bg-[#18171B] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#F4F1EB]/10 pb-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF9138]">
              Digital Twin Onboarding · Phase 4 Roadmap
            </p>
            <h2
              id="twin-preview-title"
              className="mt-1 font-display text-3xl font-bold uppercase text-[#F4F1EB]"
            >
              Create Your Digital Twin
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-full border border-[#F4F1EB]/20 p-2 text-[#A6A3AB] hover:border-[#FF9138] hover:text-[#F4F1EB] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm text-[#A6A3AB] leading-relaxed">
          <p className="text-[#F4F1EB]/90">
            The interactive AI Interview &amp; Continuity Dashboard is scheduled for the next
            implementation phase. Today you can explore live synthetic TwinBench simulations and
            verify backend API health directly.
          </p>

          <div className="border border-[#F4F1EB]/10 bg-[#29262D]/50 p-4 space-y-2 font-mono text-xs">
            <div className="flex items-center gap-2 text-[#FF9138]">
              <Shield className="h-4 w-4" />
              <span>Planned Twin Creation Flow (Phase 4)</span>
            </div>
            <p>01 · Profile &amp; dependent mapping (owner-authenticated via Supabase Auth)</p>
            <p>02 · Adaptive Gemini AI interview with explicit procedure approval</p>
            <p>03 · NetworkX dependency graph &amp; task-scoped successor grants</p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/connectivity"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#7864E8] hover:text-[#FF9138]"
          >
            Verify Backend Health API <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <div className="flex gap-3">
            <Button variant="secondary" size="sm" onClick={onClose}>
              Close
            </Button>
            <Button
              variant="primary"
              size="sm"
              href="#simulation"
              onClick={onClose}
            >
              Try Synthetic Simulation
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
