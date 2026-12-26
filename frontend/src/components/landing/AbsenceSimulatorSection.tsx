import { useState } from 'react';
import { BodyText, Eyebrow, SectionFrame, SectionHeading, SegmentedTabs } from '../ui';
import {
  SYNTHETIC_SHOWCASE_PROFILES,
  type HorizonDays,
  type TaskStatus,
} from '../../data/syntheticShowcase';

const STATUS_STYLE: Record<TaskStatus, { label: string; className: string }> = {
  transferable: {
    label: 'transferable',
    className: 'text-emerald-300 border-emerald-400/30 bg-emerald-950/30',
  },
  blocked_authority: {
    label: 'blocked_authority',
    className: 'text-[#FF9138] border-[#FF9138]/40 bg-[#FF9138]/10',
  },
  blocked_knowledge: {
    label: 'blocked_knowledge',
    className: 'text-amber-300 border-amber-400/35 bg-amber-950/30',
  },
  blocked_training: {
    label: 'blocked_training',
    className: 'text-[#7864E8] border-[#7864E8]/45 bg-[#7864E8]/10',
  },
  blocked_dependency: {
    label: 'blocked_dependency',
    className: 'text-rose-300 border-rose-400/35 bg-rose-950/30',
  },
  not_due: {
    label: 'not_due',
    className: 'text-[#A6A3AB] border-[#F4F1EB]/15 bg-[#29262D]/50',
  },
};

export function AbsenceSimulatorSection() {
  const [selectedPersonId, setSelectedPersonId] = useState<string>('P002');
  const [horizon, setHorizon] = useState<HorizonDays>(30);

  const profile =
    SYNTHETIC_SHOWCASE_PROFILES.find((p) => p.personId === selectedPersonId) ??
    SYNTHETIC_SHOWCASE_PROFILES[0];
  const metrics = profile.horizonSummary[horizon];

  return (
    <SectionFrame id="simulation" indexNumber="05" eyebrow="Interactive Absence Simulation">
      <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between" data-reveal>
        <div className="max-w-2xl space-y-4">
          <Eyebrow accent="amber">Deterministic ContinuityBench Preview</Eyebrow>
          <SectionHeading>STRESS-TEST 7, 30, OR 90 DAYS OF ABSENCE.</SectionHeading>
          <BodyText muted>
            Switch between synthetic TwinBench profiles and absence horizons to see deterministic
            readiness scores and blocked obligations calculated via dependency order.
          </BodyText>
        </div>

        <div className="rounded-md border border-[#FF9138]/35 bg-[#29262D]/60 px-4 py-3 max-w-sm">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF9138]">
            Synthetic Demo Data · Simulation Only
          </p>
          <p className="mt-1 font-mono text-[11px] text-[#A6A3AB] leading-relaxed">
            Hypothetical simulation never unlocks records. INR totals denote illustrative
            scheduled items requiring attention, not loss forecasts or payouts.
          </p>
        </div>
      </div>

      {/* Interactive controls */}
      <div
        className="mb-8 flex flex-col gap-4 border-y border-[#F4F1EB]/15 py-5 md:flex-row md:items-center md:justify-between"
        data-reveal
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A6A3AB]">
            Synthetic Twin:
          </span>
          <SegmentedTabs
            ariaLabel="Select synthetic twin profile"
            value={selectedPersonId}
            onChange={setSelectedPersonId}
            options={SYNTHETIC_SHOWCASE_PROFILES.map((p) => ({
              value: p.personId,
              label: `${p.personId} · ${p.displayName}`,
            }))}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A6A3AB]">
            Horizon:
          </span>
          <SegmentedTabs
            ariaLabel="Select absence horizon days"
            value={horizon}
            onChange={setHorizon}
            options={[
              { value: 7 as HorizonDays, label: '7 Days' },
              { value: 30 as HorizonDays, label: '30 Days' },
              { value: 90 as HorizonDays, label: '90 Days' },
            ]}
          />
        </div>
      </div>

      {/* Metrics summary strip */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 mb-8" data-reveal>
        <div className="border border-[#F4F1EB]/12 bg-[#29262D]/40 p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6A3AB]">
            Continuity Readiness
          </p>
          <p className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#FF9138]">
            {metrics.readinessPercent.toFixed(1)}%
          </p>
          <p className="mt-1 font-mono text-[11px] text-[#A6A3AB]">
            {metrics.transferableTasks} of {metrics.dueTasks} due tasks ready
          </p>
        </div>

        <div className="border border-[#F4F1EB]/12 bg-[#29262D]/40 p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6A3AB]">
            Blocked Tasks
          </p>
          <p className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#F4F1EB]">
            {metrics.blockedTasks}
          </p>
          <p className="mt-1 font-mono text-[11px] text-[#A6A3AB]">
            {metrics.notDueTasks} outside {horizon}d horizon
          </p>
        </div>

        <div className="border border-[#F4F1EB]/12 bg-[#29262D]/40 p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6A3AB]">
            Blocked Scheduled INR
          </p>
          <p className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#F4F1EB]">
            ₹{metrics.blockedScheduledAmountInr.toLocaleString('en-IN')}
          </p>
          <p className="mt-1 font-mono text-[11px] text-[#A6A3AB]">
            Illustrative attention amount
          </p>
        </div>

        <div className="border border-[#F4F1EB]/12 bg-[#29262D]/40 p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6A3AB]">
            Demo Policy Context
          </p>
          <p className="mt-2 font-sans text-sm font-semibold text-[#F4F1EB]">
            {profile.policySummary.issuer}
          </p>
          <p className="mt-1 font-mono text-[11px] text-[#7864E8]">
            {profile.policySummary.policyId} · {profile.policySummary.status}
          </p>
        </div>
      </div>

      {/* Clean task ledger */}
      <div className="overflow-x-auto border border-[#F4F1EB]/12 bg-[#18171B]" data-reveal>
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#F4F1EB]/15 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6A3AB]">
              <th className="px-4 py-3.5">Task ID</th>
              <th className="px-4 py-3.5">Responsibility</th>
              <th className="px-4 py-3.5">Due</th>
              <th className="px-4 py-3.5">Docs</th>
              <th className="px-4 py-3.5">Scheduled INR</th>
              <th className="px-4 py-3.5">Deterministic Status ({horizon}d)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F4F1EB]/10 text-sm">
            {profile.tasks.map((task) => {
              const status = task.statuses[horizon];
              const badge = STATUS_STYLE[status];
              return (
                <tr key={task.taskId} className="hover:bg-[#29262D]/30 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-[#A6A3AB]">{task.taskId}</td>
                  <td className="px-4 py-3 font-sans text-[#F4F1EB]">
                    <span>{task.title}</span>
                    {task.dependsOn && (
                      <span className="ml-2 font-mono text-[10px] text-[#A6A3AB]">
                        (req {task.dependsOn})
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-[#A6A3AB]">
                    +{task.dueInDays}d
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-[#A6A3AB]">{task.docStatus}</td>
                  <td className="px-4 py-3 font-mono text-xs text-[#F4F1EB]">
                    {task.amountDueInr > 0
                      ? `₹${task.amountDueInr.toLocaleString('en-IN')}`
                      : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${badge.className}`}
                    >
                      {badge.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </SectionFrame>
  );
}
