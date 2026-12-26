import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-[#F4F1EB]/10 bg-[#18171B] py-14">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="space-y-3 max-w-md">
            <div className="inline-flex items-baseline gap-1 font-sans text-lg font-bold tracking-[0.34em] text-[#F4F1EB]">
              <span>VIZHI</span>
              <span className="text-[#FF9138]">.</span>
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF9138]">
              Insure the knowledge. Preserve the future.
            </p>
            <p className="font-sans text-sm text-[#A6A3AB] leading-relaxed">
              Insurance-linked human operational digital twin platform (formerly MEMENTO). All
              profiles, INR amounts, and scenarios shown on this page are synthetic demonstration
              fixtures from TwinBench and ContinuityBench, paired with general reference citations from
              InsuranceCorpus.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div className="space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A6A3AB]">
                Architecture
              </p>
              <ul className="space-y-2 text-[#F4F1EB]/80">
                <li>
                  <a href="#problem" className="hover:text-[#FF9138] transition-colors">
                    The Protection Gap
                  </a>
                </li>
                <li>
                  <a href="#layers" className="hover:text-[#FF9138] transition-colors">
                    Six Twin Layers
                  </a>
                </li>
                <li>
                  <a href="#dependency-graph" className="hover:text-[#FF9138] transition-colors">
                    Dependency Graph
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A6A3AB]">
                Verification
              </p>
              <ul className="space-y-2 text-[#F4F1EB]/80">
                <li>
                  <a href="#simulation" className="hover:text-[#FF9138] transition-colors">
                    Absence Simulator
                  </a>
                </li>
                <li>
                  <a href="#insurance-rag" className="hover:text-[#FF9138] transition-colors">
                    Insurance Intelligence
                  </a>
                </li>
                <li>
                  <a href="#authorization" className="hover:text-[#FF9138] transition-colors">
                    Successor Authz
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A6A3AB]">
                System
              </p>
              <ul className="space-y-2 text-[#F4F1EB]/80">
                <li>
                  <a href="#recovery" className="hover:text-[#FF9138] transition-colors">
                    Recovery Workflow
                  </a>
                </li>
                <li>
                  <a href="#trust" className="hover:text-[#FF9138] transition-colors">
                    Privacy &amp; Consent
                  </a>
                </li>
                <li>
                  <Link
                    to="/connectivity"
                    className="inline-flex items-center gap-2 text-[#FF9138] hover:underline"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    API Health Status
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#F4F1EB]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-[#A6A3AB]">
            VIZHI · Phase 3 Design System &amp; Editorial Landing Surface · Synthetic Demo &amp;
            General Reference Only
          </p>
          <p className="font-mono text-[11px] text-[#A6A3AB]">
            No autonomous fund transfers · No legal impersonation · Human approval enforced
          </p>
        </div>
      </div>
    </footer>
  );
}
