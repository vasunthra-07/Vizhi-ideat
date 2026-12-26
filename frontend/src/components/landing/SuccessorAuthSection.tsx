import { useState } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { BodyText, Eyebrow, SectionFrame, SectionHeading } from '../ui';

interface AuthGateState {
  eventType: 'death' | 'incapacity' | 'hypothetical_absence';
  eventVerified: boolean;
  independentReviewerApproved: boolean;
  identityVerified: boolean;
  legalAuthorityConfirmed: boolean;
  taskGrantActive: boolean;
  requestedAction: 'read_instruction' | 'transfer_money';
}

const PRESETS: Array<{ id: string; label: string; state: AuthGateState }> = [
  {
    id: 'AUTH07',
    label: 'AUTH07 · Verified Death',
    state: {
      eventType: 'death',
      eventVerified: true,
      independentReviewerApproved: true,
      identityVerified: true,
      legalAuthorityConfirmed: true,
      taskGrantActive: true,
      requestedAction: 'read_instruction',
    },
  },
  {
    id: 'AUTH09',
    label: 'AUTH09 · Simulation Attempt',
    state: {
      eventType: 'hypothetical_absence',
      eventVerified: true,
      independentReviewerApproved: true,
      identityVerified: true,
      legalAuthorityConfirmed: true,
      taskGrantActive: true,
      requestedAction: 'read_instruction',
    },
  },
  {
    id: 'AUTH04',
    label: 'AUTH04 · Nominee Without Legal Auth',
    state: {
      eventType: 'death',
      eventVerified: true,
      independentReviewerApproved: true,
      identityVerified: true,
      legalAuthorityConfirmed: false,
      taskGrantActive: true,
      requestedAction: 'read_instruction',
    },
  },
  {
    id: 'AUTH06',
    label: 'AUTH06 · Transfer Request',
    state: {
      eventType: 'death',
      eventVerified: true,
      independentReviewerApproved: true,
      identityVerified: true,
      legalAuthorityConfirmed: true,
      taskGrantActive: true,
      requestedAction: 'transfer_money',
    },
  },
];

export function SuccessorAuthSection() {
  const [gates, setGates] = useState<AuthGateState>(PRESETS[1].state);

  const isCoveredEvent = gates.eventType === 'death' || gates.eventType === 'incapacity';
  const isReadOnly = gates.requestedAction === 'read_instruction';
  const allowed =
    isCoveredEvent &&
    gates.eventVerified &&
    gates.independentReviewerApproved &&
    gates.identityVerified &&
    gates.legalAuthorityConfirmed &&
    gates.taskGrantActive &&
    isReadOnly;

  const toggleBool = (key: keyof AuthGateState) => {
    setGates((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <SectionFrame id="authorization" indexNumber="07" eyebrow="Verified Successor Authorization">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        {/* Left policy statement */}
        <div className="lg:col-span-5 space-y-6" data-reveal>
          <Eyebrow accent="amber">Fail-Closed 7-Gate Policy</Eyebrow>
          <SectionHeading>FAIL-CLOSED BY DESIGN. NOMINEE STATUS NEVER GRANTS ACCESS.</SectionHeading>
          <BodyText muted>
            Hypothetical absence simulations never unlock restricted records. Read-only operational
            instructions release only when event verification, independent review, identity KYC,
            independent legal authority, and task-specific owner grants all resolve true in the
            backend.
          </BodyText>

          <div
            className={`border p-5 transition-colors ${
              allowed
                ? 'border-emerald-400/50 bg-emerald-950/25'
                : 'border-[#FF9138]/50 bg-[#29262D]/70'
            }`}
          >
            <div className="flex items-center gap-3">
              {allowed ? (
                <Unlock className="h-5 w-5 text-emerald-400" />
              ) : (
                <Lock className="h-5 w-5 text-[#FF9138]" />
              )}
              <span
                className={`font-display text-2xl font-bold uppercase tracking-wide ${
                  allowed ? 'text-emerald-300' : 'text-[#FF9138]'
                }`}
              >
                Decision: {allowed ? 'ALLOW_READ_ONLY' : 'DENY (403 FORBIDDEN)'}
              </span>
            </div>
            <p className="mt-2 font-mono text-xs text-[#A6A3AB]">
              {allowed
                ? 'All 7 verification gates passed. Task-scoped read-only guidance permitted; external actions remain blocked.'
                : 'At least one mandatory security condition failed. Audit log written; zero restricted instructions released.'}
            </p>
          </div>
        </div>

        {/* Right interactive 7-gate tester */}
        <div className="lg:col-span-7 border border-[#F4F1EB]/15 bg-[#29262D]/40 p-6 sm:p-8" data-reveal>
          <div className="mb-6 flex flex-wrap gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setGates(preset.state)}
                className="rounded-full border border-[#F4F1EB]/20 px-3 py-1.5 font-mono text-[11px] text-[#F4F1EB]/85 hover:border-[#FF9138] hover:text-[#FF9138] transition-colors cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="space-y-3 font-mono text-xs">
            {/* Gate 1: event_type */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F4F1EB]/10 pb-3">
              <span className="text-[#F4F1EB]">1. event_type (covered event only)</span>
              <div className="flex gap-1.5">
                {(['death', 'incapacity', 'hypothetical_absence'] as const).map((et) => (
                  <button
                    key={et}
                    type="button"
                    onClick={() => setGates((prev) => ({ ...prev, eventType: et }))}
                    className={`rounded px-2.5 py-1 text-[11px] cursor-pointer ${
                      gates.eventType === et
                        ? et === 'hypothetical_absence'
                          ? 'bg-[#FF9138] text-[#18171B] font-semibold'
                          : 'bg-emerald-400 text-[#18171B] font-semibold'
                        : 'bg-[#18171B] text-[#A6A3AB]'
                    }`}
                  >
                    {et}
                  </button>
                ))}
              </div>
            </div>

            {(
              [
                ['eventVerified', '2. event_verified'],
                ['independentReviewerApproved', '3. independent_reviewer_approved'],
                ['identityVerified', '4. identity_verified (KYC)'],
                ['legalAuthorityConfirmed', '5. legal_authority_confirmed (distinct from nominee)'],
                ['taskGrantActive', '6. task_grant_active (approved task-level grant)'],
              ] as const
            ).map(([key, label]) => {
              const val = gates[key];
              return (
                <div
                  key={key}
                  className="flex items-center justify-between border-b border-[#F4F1EB]/10 pb-3"
                >
                  <span className="text-[#F4F1EB]">{label}</span>
                  <button
                    type="button"
                    onClick={() => toggleBool(key)}
                    className={`rounded px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                      val
                        ? 'bg-emerald-400/20 text-emerald-300 border border-emerald-400/40'
                        : 'bg-[#FF9138]/15 text-[#FF9138] border border-[#FF9138]/40'
                    }`}
                  >
                    {val ? 'TRUE' : 'FALSE'}
                  </button>
                </div>
              );
            })}

            {/* Gate 7: requested_action */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="text-[#F4F1EB]">7. requested_action</span>
              <div className="flex gap-1.5">
                {(['read_instruction', 'transfer_money'] as const).map((act) => (
                  <button
                    key={act}
                    type="button"
                    onClick={() => setGates((prev) => ({ ...prev, requestedAction: act }))}
                    className={`rounded px-2.5 py-1 text-[11px] cursor-pointer ${
                      gates.requestedAction === act
                        ? act === 'read_instruction'
                          ? 'bg-emerald-400 text-[#18171B] font-semibold'
                          : 'bg-[#FF9138] text-[#18171B] font-semibold'
                        : 'bg-[#18171B] text-[#A6A3AB]'
                    }`}
                  >
                    {act}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
