import { useState } from 'react';
import { BodyText, Eyebrow, SectionFrame, SectionHeading } from '../ui';

interface GraphNodeDetail {
  id: string;
  label: string;
  type: 'person' | 'responsibility' | 'successor' | 'obligation' | 'policy';
  status: string;
  note: string;
  amountInr?: number;
}

const GRAPH_NODES: Record<string, GraphNodeDetail> = {
  P001: {
    id: 'P001',
    label: 'Arun Kumar',
    type: 'person',
    status: 'Twin Owner · Synthetic',
    note: 'Family business owner in Chennai. Single point of contact for core financial and operational tasks.',
  },
  'P001-T01': {
    id: 'P001-T01',
    label: 'Locate account summary',
    type: 'responsibility',
    status: 'blocked_authority · doc=missing',
    note: 'Root dependency for 4 downstream tasks (T02, T04, T07, T08). No backup successor assigned.',
  },
  'P001-T02': {
    id: 'P001-T02',
    label: 'Review household bills',
    type: 'responsibility',
    status: 'blocked_dependency (requires T01)',
    amountInr: 7500,
    note: 'Has approved grant for P001-S1, yet remains blocked because prerequisite T01 is not transferable.',
  },
  'P001-T08': {
    id: 'P001-T08',
    label: 'Prepare payroll / support review',
    type: 'responsibility',
    status: 'blocked_dependency (requires T01)',
    amountInr: 31700,
    note: 'Backup P001-S2 is trained and granted, yet T08 cannot transfer until account summary T01 is resolved.',
  },
  'P001-T03': {
    id: 'P001-T03',
    label: 'Review insurance file',
    type: 'responsibility',
    status: 'blocked_authority · grant=pending',
    note: 'Documentation is approved and backup P001-S3 is trained, but designated_backup lacks an approved access_grant.',
  },
  'P001-S3': {
    id: 'P001-S3',
    label: 'Synthetic successor 1-3',
    type: 'successor',
    status: 'identity_status=pending',
    note: 'Professional adviser designated on T03, T10, T11. Pending identity verification prevents grant approval.',
  },
  'P001-POL1': {
    id: 'P001-POL1',
    label: 'P001-POL1 · Illustrative Term',
    type: 'policy',
    status: 'status_unconfirmed',
    note: 'Fictional VIZHI Demo Insurer (NOT real). Sum assured ₹50,00,000; beneficiary reference P001-S1 does not authorize task access.',
  },
};

export function DependencyGraphSection() {
  const [selectedId, setSelectedId] = useState<string>('P001-T01');
  const selected = GRAPH_NODES[selectedId];

  const nodeButtonClass = (id: string, danger = false) => {
    const isSelected = selectedId === id;
    return `rounded-md border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
      isSelected
        ? 'border-[#FF9138] bg-[#FF9138]/15 shadow-[0_0_24px_rgba(255,145,56,0.2)]'
        : danger
          ? 'border-[#FF9138]/35 bg-[#18171B] hover:border-[#FF9138]'
          : 'border-[#7864E8]/40 bg-[#18171B] hover:border-[#7864E8]'
    }`;
  };

  return (
    <SectionFrame
      id="dependency-graph"
      indexNumber="04"
      eyebrow="Human Dependency Graph"
      surface="secondary"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end mb-12" data-reveal>
        <div className="lg:col-span-7 space-y-4">
          <Eyebrow accent="violet">NetworkX &amp; React Flow Topology</Eyebrow>
          <SectionHeading>SEE WHERE ONE ABSENCE CASCADES.</SectionHeading>
        </div>
        <div className="lg:col-span-5">
          <BodyText muted>
            Select any node in Twin <span className="font-mono text-[#F4F1EB]">P001</span> to inspect
            prerequisite propagation and why a <span className="font-mono text-[#FF9138]">designated_backup</span> edge
            never equates to approved authority.
          </BodyText>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12" data-reveal>
        {/* Interactive architectural blueprint graph */}
        <div className="lg:col-span-8 relative overflow-hidden border border-[#F4F1EB]/15 bg-[#18171B] p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#F4F1EB]/10 pb-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF9138]">
              Synthetic Dependency Snapshot · P001 (Arun Kumar)
            </span>
            <div className="flex flex-wrap gap-4 font-mono text-[10px] text-[#A6A3AB]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#FF9138]" /> Authority / Cascade Bottleneck
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#7864E8]" /> Policy / Successor Link
              </span>
            </div>
          </div>

          {/* Structured interactive dependency schematic */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:items-center">
            {/* Column 1: Owner & Policy */}
            <div className="space-y-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6A3AB]">
                01 · Twin &amp; Policy Reference
              </p>
              <button
                type="button"
                onClick={() => setSelectedId('P001')}
                className={`w-full ${nodeButtonClass('P001')}`}
              >
                <p className="font-mono text-[10px] text-[#7864E8]">PERSON · P001</p>
                <p className="mt-0.5 font-sans text-sm font-semibold text-[#F4F1EB]">
                  Arun Kumar
                </p>
              </button>
              <div className="pl-4 border-l border-dashed border-[#7864E8]/40 font-mono text-[10px] text-[#A6A3AB]">
                policy_reference →
              </div>
              <button
                type="button"
                onClick={() => setSelectedId('P001-POL1')}
                className={`w-full ${nodeButtonClass('P001-POL1')}`}
              >
                <p className="font-mono text-[10px] text-[#7864E8]">INSURANCE_POLICY</p>
                <p className="mt-0.5 font-sans text-sm font-semibold text-[#F4F1EB]">
                  P001-POL1 · ₹50L Demo
                </p>
              </button>
            </div>

            {/* Column 2: Root Bottlenecks */}
            <div className="space-y-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6A3AB]">
                02 · Root Tasks (owns_responsibility)
              </p>
              <button
                type="button"
                onClick={() => setSelectedId('P001-T01')}
                className={`w-full ${nodeButtonClass('P001-T01', true)}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-[#FF9138]">P001-T01 · DUE 1D</span>
                  <span className="font-mono text-[10px] text-[#FF9138]">NO BACKUP</span>
                </div>
                <p className="mt-1 font-sans text-sm font-semibold text-[#F4F1EB]">
                  Locate account summary
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-[#A6A3AB]">
                  doc: missing · blocks 4 tasks
                </p>
              </button>

              <button
                type="button"
                onClick={() => setSelectedId('P001-T03')}
                className={`w-full ${nodeButtonClass('P001-T03', true)}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-[#FF9138]">P001-T03 · DUE 2D</span>
                  <span className="font-mono text-[10px] text-amber-300">GRANT PENDING</span>
                </div>
                <p className="mt-1 font-sans text-sm font-semibold text-[#F4F1EB]">
                  Review insurance file
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-[#A6A3AB]">
                  doc: approved · designated_backup → S3
                </p>
              </button>
            </div>

            {/* Column 3: Cascading & Backup Nodes */}
            <div className="space-y-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6A3AB]">
                03 · Cascades (requires / backup)
              </p>
              <button
                type="button"
                onClick={() => setSelectedId('P001-T02')}
                className={`w-full ${nodeButtonClass('P001-T02', true)}`}
              >
                <p className="font-mono text-[10px] text-[#FF9138]">
                  requires T01 · ₹7,500
                </p>
                <p className="mt-0.5 font-sans text-sm font-semibold text-[#F4F1EB]">
                  Review household bills
                </p>
              </button>

              <button
                type="button"
                onClick={() => setSelectedId('P001-T08')}
                className={`w-full ${nodeButtonClass('P001-T08', true)}`}
              >
                <p className="font-mono text-[10px] text-[#FF9138]">
                  requires T01 · ₹31,700
                </p>
                <p className="mt-0.5 font-sans text-sm font-semibold text-[#F4F1EB]">
                  Prepare payroll / support review
                </p>
              </button>

              <button
                type="button"
                onClick={() => setSelectedId('P001-S3')}
                className={`w-full ${nodeButtonClass('P001-S3')}`}
              >
                <p className="font-mono text-[10px] text-[#7864E8]">
                  designated_backup · identity=pending
                </p>
                <p className="mt-0.5 font-sans text-sm font-semibold text-[#F4F1EB]">
                  Synthetic successor 1-3
                </p>
              </button>
            </div>
          </div>
        </div>

        {/* Right selected-node inspector */}
        <div className="lg:col-span-4 border border-[#F4F1EB]/15 bg-[#18171B] p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF9138]">
              Selected Graph Node
            </p>
            <h3 className="mt-3 font-display text-3xl font-bold uppercase text-[#F4F1EB]">
              {selected.label}
            </h3>
            <p className="mt-1 font-mono text-xs text-[#7864E8]">
              {selected.id} · {selected.type}
            </p>

            <div className="mt-6 space-y-4 border-t border-[#F4F1EB]/10 pt-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#A6A3AB]">
                  Evaluated State
                </p>
                <p className="mt-1 font-mono text-xs text-[#FF9138]">{selected.status}</p>
              </div>
              {typeof selected.amountInr === 'number' && (
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#A6A3AB]">
                    Linked Scheduled Obligation
                  </p>
                  <p className="mt-1 font-mono text-sm text-[#F4F1EB]">
                    ₹{selected.amountInr.toLocaleString('en-IN')} INR
                  </p>
                </div>
              )}
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#A6A3AB]">
                  Architectural Diagnosis
                </p>
                <p className="mt-1 font-sans text-sm leading-relaxed text-[#F4F1EB]/85">
                  {selected.note}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-8 border-t border-[#F4F1EB]/10 pt-4 font-mono text-[10px] text-[#A6A3AB] leading-relaxed">
            In TwinBench, 4 downstream tasks inherit blocked_dependency from P001-T01 alone.
          </p>
        </div>
      </div>
    </SectionFrame>
  );
}
