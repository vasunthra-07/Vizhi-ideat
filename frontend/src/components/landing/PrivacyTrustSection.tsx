import { BodyText, Eyebrow, SectionFrame, SectionHeading } from '../ui';

const TRUST_PILLARS = [
  {
    code: 'T1',
    title: 'Explicit Granular Consent',
    body: 'Every task-successor permission requires verified KYC identity and explicit owner approval scoped to read_instruction_and_prepare_only—and stays revocable by the owner at any time.',
  },
  {
    code: 'T2',
    title: 'Dual-Control Event Verification',
    body: 'Continuity events (death or incapacity) require documentary verification plus sign-off by an independent reviewer distinct from the requester. Incapacity workflows never imply life-insurance benefit eligibility.',
  },
  {
    code: 'T3',
    title: 'Strict Data & Corpus Isolation',
    body: 'Row-Level Security, restricted default classifications, and person-scoped pgvector partitions isolate live user vaults from synthetic benchmarks and untrusted public insurer HTML snapshots.',
  },
  {
    code: 'T4',
    title: 'Immutable Decision Audit Log',
    body: 'Every allow and deny authorization evaluation, reviewer approval, and human checklist confirmation is appended to an immutable PostgreSQL audit table where updates and deletes are blocked.',
  },
];

export function PrivacyTrustSection() {
  return (
    <SectionFrame id="trust" indexNumber="09" eyebrow="Privacy, Consent & Trust">
      <div className="mb-14 max-w-3xl space-y-4" data-reveal>
        <Eyebrow accent="amber">Security Architecture</Eyebrow>
        <SectionHeading>BUILT FOR HIGH-CONSEQUENCE TRUST.</SectionHeading>
        <BodyText muted>
          Continuity infrastructure touches a family&apos;s most sensitive operational and legal
          boundaries. VIZHI enforces security in backend policy services and PostgreSQL RLS—never
          merely in user-interface state.
        </BodyText>
      </div>

      {/* Architectural 2x2 hairline quadrant */}
      <div
        className="grid grid-cols-1 border-t border-l border-[#F4F1EB]/15 md:grid-cols-2"
        data-reveal
      >
        {TRUST_PILLARS.map((pillar) => (
          <div
            key={pillar.code}
            className="border-r border-b border-[#F4F1EB]/15 p-8 sm:p-10 lg:p-12 space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs tracking-[0.22em] text-[#FF9138]">
                {pillar.code}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#7864E8]" aria-hidden="true" />
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#F4F1EB]">
              {pillar.title}
            </h3>
            <p className="font-sans text-sm sm:text-base leading-relaxed text-[#A6A3AB]">
              {pillar.body}
            </p>
          </div>
        ))}
      </div>
    </SectionFrame>
  );
}
