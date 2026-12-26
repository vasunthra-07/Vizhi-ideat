import { useState } from 'react';
import { CheckSquare, Square } from 'lucide-react';
import { BodyText, Eyebrow, SectionFrame, SectionHeading } from '../ui';
import { P001_RECOVERY_SAMPLE } from '../../data/syntheticShowcase';

const PIPELINE_STAGES = [
  {
    step: '01',
    node: 'Deterministic Triage',
    detail: 'Orders blocked tasks by priority (high → medium → low) and due_in_days.',
  },
  {
    step: '02',
    node: 'Authz Gate Check',
    detail: 'Verifies all 7 authorization rules before any vault retrieval node executes.',
  },
  {
    step: '03',
    node: 'Vault Context Agent',
    detail: 'Fetches task-scoped, owner-approved instructions & decision memory only.',
  },
  {
    step: '04',
    node: 'Insurance Guide Agent',
    detail: 'Attaches traceable InsuranceCorpus citations for policy-linked tasks.',
  },
  {
    step: '05',
    node: 'Human Approval Gate',
    detail: 'Enforces requires_human_approval=true and external_action_allowed=false.',
  },
];

export function AgenticRecoverySection() {
  const [reviewedTasks, setReviewedTasks] = useState<Record<string, boolean>>({});

  const toggleReview = (taskId: string) => {
    setReviewedTasks((prev) => ({ ...prev, [taskId]: !prev[taskId] }));
  };

  return (
    <SectionFrame
      id="recovery"
      indexNumber="08"
      eyebrow="Agentic Recovery Workflow"
      surface="secondary"
    >
      <div className="mb-12 max-w-3xl space-y-4" data-reveal>
        <Eyebrow accent="violet">LangGraph Orchestration</Eyebrow>
        <SectionHeading>AGENTS PREPARE THE PATH. HUMANS HOLD THE KEY.</SectionHeading>
        <BodyText muted>
          Following a verified continuity event, VIZHI&apos;s multi-agent workflow compiles a
          prioritized recovery checklist. Autonomous money transfers, document signing, and insurer
          submissions remain structurally disabled.
        </BodyText>
      </div>

      {/* Horizontal 5-stage LangGraph pipeline */}
      <div
        className="mb-12 grid grid-cols-1 gap-px border border-[#F4F1EB]/15 bg-[#F4F1EB]/10 sm:grid-cols-2 lg:grid-cols-5"
        data-reveal
      >
        {PIPELINE_STAGES.map((stage) => (
          <div key={stage.step} className="bg-[#18171B] p-5 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#FF9138]">
                NODE {stage.step}
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold uppercase text-[#F4F1EB]">
                {stage.node}
              </h3>
            </div>
            <p className="mt-4 font-sans text-xs leading-relaxed text-[#A6A3AB]">{stage.detail}</p>
          </div>
        ))}
      </div>

      {/* Sample prioritized action checklist from P001-A30 */}
      <div className="border border-[#F4F1EB]/15 bg-[#18171B] p-6 sm:p-8" data-reveal>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#F4F1EB]/10 pb-4">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF9138]">
            Prioritized Checklist Preview · ContinuityBench P001-A30 (Simulation Mode)
          </span>
          <span className="font-mono text-[11px] text-[#A6A3AB]">
            external_action_allowed: false · requires_human_approval: true
          </span>
        </div>

        <div className="divide-y divide-[#F4F1EB]/10">
          {P001_RECOVERY_SAMPLE.map((action) => {
            const checked = Boolean(reviewedTasks[action.taskId]);
            return (
              <div
                key={action.taskId}
                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs text-[#FF9138]">{action.taskId}</span>
                    <span className="font-sans text-sm font-semibold text-[#F4F1EB]">
                      {action.title}
                    </span>
                    <span className="rounded border border-[#F4F1EB]/15 px-2 py-0.5 font-mono text-[10px] uppercase text-[#A6A3AB]">
                      {action.priority} · due +{action.dueInDays}d
                    </span>
                    <span className="font-mono text-[10px] text-[#7864E8]">{action.reason}</span>
                  </div>
                  <p className="font-sans text-sm text-[#A6A3AB]">{action.recommendation}</p>
                </div>

                <button
                  type="button"
                  onClick={() => toggleReview(action.taskId)}
                  className={`inline-flex items-center gap-2 rounded border px-3.5 py-2 font-mono text-xs transition-colors shrink-0 cursor-pointer ${
                    checked
                      ? 'border-emerald-400/50 bg-emerald-950/30 text-emerald-300'
                      : 'border-[#F4F1EB]/20 text-[#F4F1EB]/80 hover:border-[#FF9138]'
                  }`}
                >
                  {checked ? (
                    <CheckSquare className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Square className="h-4 w-4 text-[#A6A3AB]" />
                  )}
                  {checked ? 'Human Review Marked' : 'Mark Human Review'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </SectionFrame>
  );
}
