import { BodyText, Eyebrow, SectionFrame, SectionHeading } from '../ui';

const PROTECTION_CONTRAST = [
  {
    dimension: 'Capital Payout',
    conventional: 'Issues lump-sum death benefit after claim documentation.',
    reality: 'Does not locate bank records, vendor ledgers, or pending obligations.',
  },
  {
    dimension: 'Tacit Knowledge',
    conventional: 'Assumes family or colleagues already know how accounts operate.',
    reality: 'Single-person dependencies stall recurring bills, loans, and payroll.',
  },
  {
    dimension: 'Backup Authority',
    conventional: 'Lists a policy nominee for benefit settlement.',
    reality: 'Nominee status grants zero legal or operational authority over tasks.',
  },
  {
    dimension: 'Claim Friction',
    conventional: 'Leaves grieving families searching fragmented insurer PDFs.',
    reality: 'Missing policy schedules or unclear form rules delay resolution.',
  },
];

export function ProblemSection() {
  return (
    <SectionFrame id="problem" indexNumber="02" eyebrow="The Continuity Gap" surface="secondary">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Left editorial manifesto */}
        <div className="lg:col-span-5 space-y-6" data-reveal>
          <Eyebrow accent="amber">Why financial cover is incomplete</Eyebrow>
          <SectionHeading>
            FINANCIAL PAYOUT ALONE LEAVES OPERATIONS EXPOSED.
          </SectionHeading>
          <BodyText muted>
            Traditional life insurance safeguards financial value, yet overlooks the immediate
            collapse of everyday workflows, institutional memory, and decision authority when an
            individual becomes unexpectedly unavailable.
          </BodyText>

          {/* Grounded TwinBench P001 baseline callout */}
          <div className="border-l-2 border-[#FF9138] bg-[#18171B]/70 px-5 py-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF9138]">
              Synthetic Benchmark Observation · Twin P001 (Arun Kumar)
            </p>
            <div className="mt-3 grid grid-cols-3 gap-4">
              <div>
                <p className="font-display text-3xl font-bold text-[#F4F1EB]">12</p>
                <p className="font-mono text-[11px] text-[#A6A3AB]">Critical tasks</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-[#FF9138]">0.0%</p>
                <p className="font-mono text-[11px] text-[#A6A3AB]">30d readiness</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-[#F4F1EB]">₹69,600</p>
                <p className="font-mono text-[11px] text-[#A6A3AB]">Blocked attention</p>
              </div>
            </div>
            <p className="mt-2 font-mono text-[10px] text-[#A6A3AB]">
              Illustrative scheduled INR obligations requiring attention in synthetic fixture P001-A30.
            </p>
          </div>
        </div>

        {/* Right clean hairline ledger (distinct from SaaS card grids) */}
        <div className="lg:col-span-7 flex flex-col justify-center" data-reveal>
          <div className="border-t border-[#F4F1EB]/15">
            {PROTECTION_CONTRAST.map((row) => (
              <div
                key={row.dimension}
                className="grid grid-cols-1 gap-4 border-b border-[#F4F1EB]/15 py-6 sm:grid-cols-12 sm:gap-6"
              >
                <div className="sm:col-span-3">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF9138]">
                    {row.dimension}
                  </span>
                </div>
                <div className="sm:col-span-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#A6A3AB] mb-1">
                    Conventional Policy
                  </p>
                  <p className="font-sans text-sm text-[#A6A3AB] leading-relaxed">
                    {row.conventional}
                  </p>
                </div>
                <div className="sm:col-span-5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#7864E8] mb-1">
                    Operational Impact
                  </p>
                  <p className="font-sans text-sm text-[#F4F1EB] leading-relaxed">
                    {row.reality}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
