import { useState } from 'react';
import { ExternalLink, ShieldCheck, AlertCircle } from 'lucide-react';
import { BodyText, Eyebrow, SectionFrame, SectionHeading } from '../ui';
import { INSURANCE_RAG_PREVIEWS } from '../../data/syntheticShowcase';

export function InsuranceIntelligenceSection() {
  const [selectedId, setSelectedId] = useState<string>(INSURANCE_RAG_PREVIEWS[0].id);
  const active =
    INSURANCE_RAG_PREVIEWS.find((item) => item.id === selectedId) ?? INSURANCE_RAG_PREVIEWS[0];

  return (
    <SectionFrame
      id="insurance-rag"
      indexNumber="06"
      eyebrow="Insurance Intelligence & RAG"
      surface="secondary"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
        {/* Left narrative + corpus provenance constraints */}
        <div className="lg:col-span-5 space-y-6" data-reveal>
          <Eyebrow accent="violet">Isolated InsuranceCorpus Index</Eyebrow>
          <SectionHeading>SOURCE-CITED CLAIM GUIDANCE. ZERO GUESSWORK.</SectionHeading>
          <BodyText muted>
            VIZHI separates synthetic policyholder profiles from public Indian insurance reference
            publications. Every answer retrieves exact source IDs and section locators—and
            explicitly abstains when an insurer document is missing or unconfirmed.
          </BodyText>

          <div className="space-y-3 border-t border-[#F4F1EB]/15 pt-6 font-mono text-xs text-[#A6A3AB]">
            <div className="flex justify-between">
              <span>Indexed Manifest Entries</span>
              <span className="text-[#F4F1EB]">13 Sources (9 Downloaded · 4 Unavailable)</span>
            </div>
            <div className="flex justify-between">
              <span>Reference Notes Index</span>
              <span className="text-[#F4F1EB]">13 Notes (RAG001–RAG013)</span>
            </div>
            <div className="flex justify-between">
              <span>Synthetic Policy Blending</span>
              <span className="text-[#FF9138]">Strictly Prohibited</span>
            </div>
            <div className="flex justify-between">
              <span>Eligibility / Settlement Promises</span>
              <span className="text-[#FF9138]">Blocked (Escalate to Insurer)</span>
            </div>
          </div>
        </div>

        {/* Right interactive citation inspector */}
        <div className="lg:col-span-7 border border-[#F4F1EB]/15 bg-[#18171B] p-6 sm:p-8" data-reveal>
          <div className="flex flex-wrap gap-2 border-b border-[#F4F1EB]/10 pb-5">
            {INSURANCE_RAG_PREVIEWS.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`rounded-full px-4 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#7864E8] text-[#F4F1EB] font-medium'
                      : 'border border-[#F4F1EB]/15 text-[#A6A3AB] hover:border-[#F4F1EB]/40 hover:text-[#F4F1EB]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6A3AB]">
                Query
              </p>
              <p className="mt-1 font-sans text-base font-medium text-[#F4F1EB]">
                &ldquo;{active.query}&rdquo;
              </p>
            </div>

            <div
              className={`border-l-2 px-4 py-3.5 ${
                active.status === 'answered_with_citations'
                  ? 'border-emerald-400 bg-emerald-950/20'
                  : 'border-[#FF9138] bg-[#FF9138]/10'
              }`}
            >
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                {active.status === 'answered_with_citations' ? (
                  <>
                    <ShieldCheck className="h-4 w-4 text-emerald-400" />
                    <span className="text-emerald-300">Answered with Public Citations</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="h-4 w-4 text-[#FF9138]" />
                    <span className="text-[#FF9138]">
                      Insufficient Information · Honest Abstention
                    </span>
                  </>
                )}
              </div>
              <p className="mt-2 font-sans text-sm leading-relaxed text-[#F4F1EB]/90">
                {active.summary}
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6A3AB]">
                Source Traceability (InsuranceCorpus)
              </p>
              {active.citations.map((cite) => (
                <div
                  key={`${cite.sourceId}-${cite.noteId}`}
                  className="flex flex-col gap-2 border border-[#F4F1EB]/10 bg-[#29262D]/40 p-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-mono text-xs text-[#F4F1EB]">
                      <span className="text-[#FF9138]">{cite.sourceId}</span> · {cite.issuer} ·{' '}
                      <span className="text-[#A6A3AB]">{cite.locator}</span>
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-[#A6A3AB]">
                      note: {cite.noteId} · status: {cite.manifestStatus} · retrieved{' '}
                      {cite.retrievedOn}
                    </p>
                  </div>
                  <a
                    href={cite.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[#7864E8] hover:text-[#FF9138] shrink-0"
                  >
                    Official URL <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
