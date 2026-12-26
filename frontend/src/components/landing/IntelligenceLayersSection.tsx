import { useState } from 'react';
import { BodyText, Eyebrow, SectionFrame, SectionHeading } from '../ui';

interface IntelligenceLayer {
  code: string;
  name: string;
  subsystem: string;
  summary: string;
  mechanism: string;
  guardrail: string;
}

const LAYERS: IntelligenceLayer[] = [
  {
    code: '01',
    name: 'Human Digital Twin Engine',
    subsystem: 'Twin Schema · TwinBench Seeded',
    summary:
      'Maintains a living operational representation of an individual—capturing dependents, successors, responsibilities, financial obligations, and policy references.',
    mechanism: 'Normalized PostgreSQL twin entities strictly partitioned between synthetic demos and live users.',
    guardrail: 'Synthetic records carry synthetic=true and never mix with live policyholder data.',
  },
  {
    code: '02',
    name: 'AI Interview Engine',
    subsystem: 'Gemini Structured Elicitation',
    summary:
      'Conducts adaptive conversations targeting undocumented operational gaps—surfacing where records live, who handles exceptions, and what prerequisites block continuity.',
    mechanism: 'Extracts draft procedures and decision rules marked approved=false pending review.',
    guardrail: 'Explicit twin-owner confirmation is mandatory before promoting any AI-extracted item.',
  },
  {
    code: '03',
    name: 'Knowledge Vault',
    subsystem: 'pgvector · Restricted Classification',
    summary:
      'Stores owner-approved operational procedures, decision memory, and encrypted knowledge artifacts, clearly distinguishing approved, stale, and missing guidance.',
    mechanism: '768-dimensional semantic indexing per person_id with mandatory owner/authorized scope checks.',
    guardrail: 'All personal operational procedures default to classification=restricted.',
  },
  {
    code: '04',
    name: 'Human Dependency Graph',
    subsystem: 'NetworkX + React Flow',
    summary:
      'Models six entity types and six typed directed edges to expose single-person bottlenecks, prerequisite cascades, and unverified backup designations.',
    mechanism: 'Topological ordering and downstream blast-radius scoring across task dependencies.',
    guardrail: 'Visually separates designated_backup edges from verified access_grants.',
  },
  {
    code: '05',
    name: 'Continuity Readiness & Absence Simulation',
    subsystem: 'Deterministic 7 / 30 / 90-Day Rules',
    summary:
      'Runs deterministic first-match-wins absence scenarios to quantify transferable vs. blocked tasks and scheduled INR amounts requiring attention.',
    mechanism: 'Evaluated strictly from live task, grant, and obligation rules—never reading test labels.',
    guardrail: 'Hypothetical simulations never release documents or forecast actuarial losses.',
  },
  {
    code: '06',
    name: 'Verified Recovery & Insurance Intelligence',
    subsystem: 'LangGraph + Fail-Closed Authz + RAG',
    summary:
      'Coordinates read-only successor recovery checklists and source-cited insurer claim guidance only after independent event and legal verification.',
    mechanism: 'Seven-gate backend PDP + isolated InsuranceCorpus vector index.',
    guardrail: 'Every recovery step enforces requires_human_approval=true and external_action_allowed=false.',
  },
];

export function IntelligenceLayersSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = LAYERS[activeIndex];

  return (
    <SectionFrame id="layers" indexNumber="03" eyebrow="Platform Architecture">
      <div className="mb-12 max-w-3xl space-y-4" data-reveal>
        <Eyebrow accent="amber">Six Intelligence Layers</Eyebrow>
        <SectionHeading>FROM TACIT MEMORY TO VERIFIED CONTINUITY.</SectionHeading>
        <BodyText muted>
          Explore how VIZHI combines deterministic graph intelligence, isolated retrieval, and
          fail-closed authorization without turning control over to autonomous black boxes.
        </BodyText>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
        {/* Left interactive detail stage */}
        <div
          className="lg:col-span-5 lg:sticky lg:top-28 border border-[#F4F1EB]/15 bg-[#29262D]/50 p-7 sm:p-9"
          data-reveal
        >
          <div className="flex items-center justify-between border-b border-[#F4F1EB]/10 pb-4">
            <span className="font-mono text-xs tracking-[0.22em] text-[#FF9138]">
              LAYER {active.code}
            </span>
            <span className="font-mono text-[11px] text-[#7864E8]">{active.subsystem}</span>
          </div>

          <h3 className="mt-6 font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#F4F1EB]">
            {active.name}
          </h3>
          <p className="mt-4 font-sans text-base leading-relaxed text-[#F4F1EB]/90">
            {active.summary}
          </p>

          <div className="mt-8 space-y-4 border-t border-[#F4F1EB]/10 pt-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A6A3AB]">
                Core Mechanism
              </p>
              <p className="mt-1 font-sans text-sm text-[#F4F1EB]/80">{active.mechanism}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF9138]">
                Enforced Invariant
              </p>
              <p className="mt-1 font-mono text-xs text-[#F4F1EB]/85 leading-relaxed">
                {active.guardrail}
              </p>
            </div>
          </div>
        </div>

        {/* Right clean hairline strata index */}
        <div className="lg:col-span-7 border-t border-[#F4F1EB]/15" data-reveal>
          {LAYERS.map((layer, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={layer.code}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`group flex w-full items-start justify-between gap-6 border-b border-[#F4F1EB]/15 py-6 text-left transition-colors cursor-pointer ${
                  isSelected ? 'bg-[#29262D]/40 px-4 -mx-4 sm:px-6 sm:-mx-6' : 'hover:bg-[#29262D]/20'
                }`}
              >
                <div className="flex items-baseline gap-5">
                  <span
                    className={`font-mono text-xs tracking-[0.2em] ${
                      isSelected ? 'text-[#FF9138]' : 'text-[#A6A3AB]'
                    }`}
                  >
                    {layer.code}
                  </span>
                  <div>
                    <p
                      className={`font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight transition-colors ${
                        isSelected
                          ? 'text-[#F4F1EB]'
                          : 'text-[#F4F1EB]/75 group-hover:text-[#F4F1EB]'
                      }`}
                    >
                      {layer.name}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#A6A3AB]">{layer.subsystem}</p>
                  </div>
                </div>
                <span
                  className={`mt-2 h-2 w-2 shrink-0 rounded-full transition-colors ${
                    isSelected ? 'bg-[#FF9138]' : 'bg-[#F4F1EB]/20 group-hover:bg-[#FF9138]/60'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </SectionFrame>
  );
}
