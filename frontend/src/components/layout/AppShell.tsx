import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[#18171B] text-[#F4F1EB] flex flex-col">
      <header className="border-b border-[#F4F1EB]/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="inline-flex items-baseline gap-1 text-lg font-bold tracking-[0.3em] text-[#F4F1EB]">
            <span>VIZHI</span>
            <span className="text-[#FF9138]">.</span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A6A3AB] hover:text-[#FF9138] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Landing
          </Link>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-widest text-[#FF9138] border border-[#FF9138]/35 rounded-full px-3 py-1">
          System Health
        </span>
      </header>
      <main className="flex-1 flex items-center justify-center p-6">{children}</main>
    </div>
  );
}
