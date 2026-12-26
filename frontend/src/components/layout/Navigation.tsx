import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '../ui';

const NAV_ITEMS = [
  { label: 'Problem', href: '#problem' },
  { label: 'Layers', href: '#layers' },
  { label: 'Simulation', href: '#simulation' },
  { label: 'Trust', href: '#trust' },
];

export function Navigation({ onOpenCreateTwin }: { onOpenCreateTwin: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#F4F1EB]/10 bg-[#18171B]/88 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1380px] items-center justify-between px-6 sm:px-10 lg:px-16">
        <a
          href="#hero"
          className="inline-flex items-baseline gap-1 font-sans text-lg font-bold tracking-[0.34em] text-[#F4F1EB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF9138]"
        >
          <span>VIZHI</span>
          <span className="text-[#FF9138]">.</span>
        </a>

        {/* Minimal desktop links matching reference navigation restraint */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-10">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-sans text-sm text-[#F4F1EB]/80 transition-colors hover:text-[#FF9138]"
            >
              {item.label}
            </a>
          ))}
          <Button variant="secondary" size="sm" withArrow onClick={onOpenCreateTwin}>
            Create Your Digital Twin
          </Button>
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F1EB]/20 text-[#F4F1EB] md:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-[#F4F1EB]/15 bg-[#18171B]/96 px-6 py-6 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-sans text-base text-[#F4F1EB]/90 py-1 hover:text-[#FF9138]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2">
              <Button
                variant="primary"
                size="md"
                withArrow
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCreateTwin();
                }}
              >
                Create Your Digital Twin
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
