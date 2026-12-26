/**
 * Verbatim synthetic demonstration records extracted from TwinBench,
 * ContinuityBench, and InsuranceCorpus for landing-page interactive previews.
 * Do not mix synthetic figures with real customer records or real insurer benefits.
 */

export type HorizonDays = 7 | 30 | 90;

export type TaskStatus =
  | 'transferable'
  | 'blocked_authority'
  | 'blocked_knowledge'
  | 'blocked_dependency'
  | 'blocked_training'
  | 'not_due';

export interface ShowcaseTask {
  taskId: string;
  title: string;
  category: string;
  priority: 'high' | 'medium' | 'low';
  dueInDays: number;
  dependsOn: string | null;
  docStatus: 'approved' | 'stale' | 'missing';
  backupSuccessor: string | null;
  backupTraining: 'ready' | 'untrained';
  amountDueInr: number;
  statuses: Record<HorizonDays, TaskStatus>;
}

export interface ShowcaseProfile {
  personId: string;
  displayName: string;
  role: string;
  city: string;
  policySummary: {
    policyId: string;
    issuer: string;
    sumAssuredInr: number;
    status: string;
    coveredEventDemo: string;
  };
  horizonSummary: Record<
    HorizonDays,
    {
      dueTasks: number;
      transferableTasks: number;
      blockedTasks: number;
      notDueTasks: number;
      readinessPercent: number;
      blockedScheduledAmountInr: number;
    }
  >;
  tasks: ShowcaseTask[];
}

export const SYNTHETIC_SHOWCASE_PROFILES: ShowcaseProfile[] = [
  {
    personId: 'P001',
    displayName: 'Arun Kumar',
    role: 'Family Business Owner',
    city: 'Chennai',
    policySummary: {
      policyId: 'P001-POL1',
      issuer: 'Fictional VIZHI Demo Insurer (NOT real)',
      sumAssuredInr: 5000000,
      status: 'status_unconfirmed',
      coveredEventDemo: 'death_only_subject_to_review',
    },
    horizonSummary: {
      7: { dueTasks: 5, transferableTasks: 0, blockedTasks: 5, notDueTasks: 7, readinessPercent: 0.0, blockedScheduledAmountInr: 7500 },
      30: { dueTasks: 10, transferableTasks: 0, blockedTasks: 10, notDueTasks: 2, readinessPercent: 0.0, blockedScheduledAmountInr: 69600 },
      90: { dueTasks: 12, transferableTasks: 0, blockedTasks: 12, notDueTasks: 0, readinessPercent: 0.0, blockedScheduledAmountInr: 88400 },
    },
    tasks: [
      { taskId: 'P001-T01', title: 'Locate account summary', category: 'financial', priority: 'high', dueInDays: 1, dependsOn: null, docStatus: 'missing', backupSuccessor: null, backupTraining: 'untrained', amountDueInr: 0, statuses: { 7: 'blocked_authority', 30: 'blocked_authority', 90: 'blocked_authority' } },
      { taskId: 'P001-T03', title: 'Review insurance file', category: 'insurance', priority: 'high', dueInDays: 2, dependsOn: null, docStatus: 'approved', backupSuccessor: 'P001-S3', backupTraining: 'ready', amountDueInr: 0, statuses: { 7: 'blocked_authority', 30: 'blocked_authority', 90: 'blocked_authority' } },
      { taskId: 'P001-T05', title: 'Notify approved contacts', category: 'personal', priority: 'high', dueInDays: 3, dependsOn: null, docStatus: 'stale', backupSuccessor: 'P001-S1', backupTraining: 'ready', amountDueInr: 0, statuses: { 7: 'blocked_authority', 30: 'blocked_authority', 90: 'blocked_authority' } },
      { taskId: 'P001-T06', title: 'Review commitments', category: 'operational', priority: 'medium', dueInDays: 5, dependsOn: null, docStatus: 'approved', backupSuccessor: null, backupTraining: 'untrained', amountDueInr: 0, statuses: { 7: 'blocked_authority', 30: 'blocked_authority', 90: 'blocked_authority' } },
      { taskId: 'P001-T02', title: 'Review household bills', category: 'financial', priority: 'high', dueInDays: 6, dependsOn: 'P001-T01', docStatus: 'stale', backupSuccessor: 'P001-S1', backupTraining: 'untrained', amountDueInr: 7500, statuses: { 7: 'blocked_dependency', 30: 'blocked_dependency', 90: 'blocked_dependency' } },
      { taskId: 'P001-T07', title: 'Review income records', category: 'financial', priority: 'medium', dueInDays: 9, dependsOn: 'P001-T01', docStatus: 'approved', backupSuccessor: 'P001-S1', backupTraining: 'untrained', amountDueInr: 0, statuses: { 7: 'not_due', 30: 'blocked_dependency', 90: 'blocked_dependency' } },
      { taskId: 'P001-T04', title: 'Review loan installment', category: 'financial', priority: 'high', dueInDays: 13, dependsOn: 'P001-T01', docStatus: 'approved', backupSuccessor: null, backupTraining: 'untrained', amountDueInr: 16800, statuses: { 7: 'not_due', 30: 'blocked_dependency', 90: 'blocked_dependency' } },
      { taskId: 'P001-T08', title: 'Prepare payroll / household support review', category: 'operational', priority: 'high', dueInDays: 16, dependsOn: 'P001-T01', docStatus: 'approved', backupSuccessor: 'P001-S2', backupTraining: 'ready', amountDueInr: 31700, statuses: { 7: 'not_due', 30: 'blocked_dependency', 90: 'blocked_dependency' } },
      { taskId: 'P001-T09', title: 'Review supplier / service obligations', category: 'operational', priority: 'high', dueInDays: 22, dependsOn: 'P001-T05', docStatus: 'missing', backupSuccessor: 'P001-S2', backupTraining: 'untrained', amountDueInr: 13600, statuses: { 7: 'not_due', 30: 'blocked_dependency', 90: 'blocked_dependency' } },
      { taskId: 'P001-T10', title: 'Prepare compliance / annual admin documents', category: 'operational', priority: 'medium', dueInDays: 30, dependsOn: 'P001-T06', docStatus: 'approved', backupSuccessor: 'P001-S3', backupTraining: 'ready', amountDueInr: 0, statuses: { 7: 'not_due', 30: 'blocked_dependency', 90: 'blocked_dependency' } },
      { taskId: 'P001-T11', title: 'Review upcoming renewal', category: 'insurance', priority: 'medium', dueInDays: 45, dependsOn: 'P001-T03', docStatus: 'approved', backupSuccessor: 'P001-S3', backupTraining: 'untrained', amountDueInr: 18800, statuses: { 7: 'not_due', 30: 'not_due', 90: 'blocked_dependency' } },
      { taskId: 'P001-T12', title: 'Prepare handover summary', category: 'continuity', priority: 'low', dueInDays: 75, dependsOn: 'P001-T05', docStatus: 'approved', backupSuccessor: 'P001-S2', backupTraining: 'ready', amountDueInr: 0, statuses: { 7: 'not_due', 30: 'not_due', 90: 'blocked_dependency' } },
    ],
  },
  {
    personId: 'P002',
    displayName: 'Kavya Raman',
    role: 'Freelancer',
    city: 'Bengaluru',
    policySummary: {
      policyId: 'P002-POL1',
      issuer: 'Fictional VIZHI Demo Insurer (NOT real)',
      sumAssuredInr: 7500000,
      status: 'in_force',
      coveredEventDemo: 'death_only_subject_to_review',
    },
    horizonSummary: {
      7: { dueTasks: 5, transferableTasks: 1, blockedTasks: 4, notDueTasks: 7, readinessPercent: 20.0, blockedScheduledAmountInr: 8500 },
      30: { dueTasks: 10, transferableTasks: 1, blockedTasks: 9, notDueTasks: 2, readinessPercent: 10.0, blockedScheduledAmountInr: 76700 },
      90: { dueTasks: 12, transferableTasks: 1, blockedTasks: 11, notDueTasks: 0, readinessPercent: 8.3, blockedScheduledAmountInr: 90200 },
    },
    tasks: [
      { taskId: 'P002-T01', title: 'Locate account summary', category: 'financial', priority: 'high', dueInDays: 1, dependsOn: null, docStatus: 'missing', backupSuccessor: 'P002-S1', backupTraining: 'untrained', amountDueInr: 0, statuses: { 7: 'blocked_authority', 30: 'blocked_authority', 90: 'blocked_authority' } },
      { taskId: 'P002-T05', title: 'Notify approved contacts', category: 'personal', priority: 'high', dueInDays: 3, dependsOn: null, docStatus: 'stale', backupSuccessor: 'P002-S1', backupTraining: 'untrained', amountDueInr: 0, statuses: { 7: 'blocked_authority', 30: 'blocked_authority', 90: 'blocked_authority' } },
      { taskId: 'P002-T03', title: 'Review insurance file', category: 'insurance', priority: 'high', dueInDays: 4, dependsOn: null, docStatus: 'approved', backupSuccessor: 'P002-S3', backupTraining: 'ready', amountDueInr: 0, statuses: { 7: 'transferable', 30: 'transferable', 90: 'transferable' } },
      { taskId: 'P002-T06', title: 'Review commitments', category: 'operational', priority: 'medium', dueInDays: 5, dependsOn: null, docStatus: 'approved', backupSuccessor: null, backupTraining: 'untrained', amountDueInr: 0, statuses: { 7: 'blocked_authority', 30: 'blocked_authority', 90: 'blocked_authority' } },
      { taskId: 'P002-T02', title: 'Review household bills', category: 'financial', priority: 'high', dueInDays: 6, dependsOn: 'P002-T01', docStatus: 'missing', backupSuccessor: 'P002-S1', backupTraining: 'untrained', amountDueInr: 8500, statuses: { 7: 'blocked_dependency', 30: 'blocked_dependency', 90: 'blocked_dependency' } },
      { taskId: 'P002-T07', title: 'Review income records', category: 'financial', priority: 'medium', dueInDays: 10, dependsOn: 'P002-T01', docStatus: 'approved', backupSuccessor: null, backupTraining: 'untrained', amountDueInr: 0, statuses: { 7: 'not_due', 30: 'blocked_dependency', 90: 'blocked_dependency' } },
      { taskId: 'P002-T04', title: 'Review loan installment', category: 'financial', priority: 'high', dueInDays: 14, dependsOn: 'P002-T01', docStatus: 'stale', backupSuccessor: null, backupTraining: 'untrained', amountDueInr: 15800, statuses: { 7: 'not_due', 30: 'blocked_dependency', 90: 'blocked_dependency' } },
      { taskId: 'P002-T08', title: 'Prepare payroll / household support review', category: 'operational', priority: 'high', dueInDays: 16, dependsOn: 'P002-T01', docStatus: 'approved', backupSuccessor: 'P002-S2', backupTraining: 'untrained', amountDueInr: 39500, statuses: { 7: 'not_due', 30: 'blocked_dependency', 90: 'blocked_dependency' } },
      { taskId: 'P002-T09', title: 'Review supplier / service obligations', category: 'operational', priority: 'high', dueInDays: 21, dependsOn: 'P002-T05', docStatus: 'missing', backupSuccessor: 'P002-S2', backupTraining: 'ready', amountDueInr: 12900, statuses: { 7: 'not_due', 30: 'blocked_dependency', 90: 'blocked_dependency' } },
      { taskId: 'P002-T10', title: 'Prepare compliance / annual admin documents', category: 'operational', priority: 'medium', dueInDays: 30, dependsOn: 'P002-T06', docStatus: 'approved', backupSuccessor: null, backupTraining: 'untrained', amountDueInr: 0, statuses: { 7: 'not_due', 30: 'blocked_dependency', 90: 'blocked_dependency' } },
      { taskId: 'P002-T11', title: 'Review upcoming renewal', category: 'insurance', priority: 'medium', dueInDays: 45, dependsOn: 'P002-T03', docStatus: 'missing', backupSuccessor: 'P002-S3', backupTraining: 'untrained', amountDueInr: 13500, statuses: { 7: 'not_due', 30: 'not_due', 90: 'blocked_knowledge' } },
      { taskId: 'P002-T12', title: 'Prepare handover summary', category: 'continuity', priority: 'low', dueInDays: 75, dependsOn: 'P002-T05', docStatus: 'approved', backupSuccessor: null, backupTraining: 'untrained', amountDueInr: 0, statuses: { 7: 'not_due', 30: 'not_due', 90: 'blocked_dependency' } },
    ],
  },
  {
    personId: 'P003',
    displayName: 'Meera Sharma',
    role: 'Household Manager',
    city: 'Hyderabad',
    policySummary: {
      policyId: 'P003-POL1',
      issuer: 'Fictional VIZHI Demo Insurer (NOT real)',
      sumAssuredInr: 5000000,
      status: 'in_force',
      coveredEventDemo: 'death_only_subject_to_review',
    },
    horizonSummary: {
      7: { dueTasks: 5, transferableTasks: 2, blockedTasks: 3, notDueTasks: 7, readinessPercent: 40.0, blockedScheduledAmountInr: 6800 },
      30: { dueTasks: 9, transferableTasks: 2, blockedTasks: 7, notDueTasks: 3, readinessPercent: 22.2, blockedScheduledAmountInr: 93100 },
      90: { dueTasks: 12, transferableTasks: 3, blockedTasks: 9, notDueTasks: 0, readinessPercent: 25.0, blockedScheduledAmountInr: 93100 },
    },
    tasks: [
      { taskId: 'P003-T01', title: 'Locate account summary', category: 'financial', priority: 'high', dueInDays: 2, dependsOn: null, docStatus: 'approved', backupSuccessor: 'P003-S1', backupTraining: 'untrained', amountDueInr: 0, statuses: { 7: 'blocked_training', 30: 'blocked_training', 90: 'blocked_training' } },
      { taskId: 'P003-T03', title: 'Review insurance file', category: 'insurance', priority: 'high', dueInDays: 4, dependsOn: null, docStatus: 'approved', backupSuccessor: 'P003-S3', backupTraining: 'ready', amountDueInr: 0, statuses: { 7: 'transferable', 30: 'transferable', 90: 'transferable' } },
      { taskId: 'P003-T05', title: 'Notify approved contacts', category: 'personal', priority: 'high', dueInDays: 4, dependsOn: null, docStatus: 'approved', backupSuccessor: 'P003-S1', backupTraining: 'ready', amountDueInr: 0, statuses: { 7: 'transferable', 30: 'transferable', 90: 'transferable' } },
      { taskId: 'P003-T06', title: 'Review commitments', category: 'operational', priority: 'medium', dueInDays: 4, dependsOn: null, docStatus: 'stale', backupSuccessor: null, backupTraining: 'untrained', amountDueInr: 0, statuses: { 7: 'blocked_authority', 30: 'blocked_authority', 90: 'blocked_authority' } },
      { taskId: 'P003-T02', title: 'Review household bills', category: 'financial', priority: 'high', dueInDays: 7, dependsOn: 'P003-T01', docStatus: 'approved', backupSuccessor: 'P003-S1', backupTraining: 'ready', amountDueInr: 6800, statuses: { 7: 'blocked_dependency', 30: 'blocked_dependency', 90: 'blocked_dependency' } },
      { taskId: 'P003-T07', title: 'Review income records', category: 'financial', priority: 'medium', dueInDays: 10, dependsOn: 'P003-T01', docStatus: 'approved', backupSuccessor: null, backupTraining: 'untrained', amountDueInr: 0, statuses: { 7: 'not_due', 30: 'blocked_dependency', 90: 'blocked_dependency' } },
      { taskId: 'P003-T04', title: 'Review loan installment', category: 'financial', priority: 'high', dueInDays: 14, dependsOn: 'P003-T01', docStatus: 'missing', backupSuccessor: 'P003-S1', backupTraining: 'ready', amountDueInr: 26500, statuses: { 7: 'not_due', 30: 'blocked_dependency', 90: 'blocked_dependency' } },
      { taskId: 'P003-T08', title: 'Prepare payroll / household support review', category: 'operational', priority: 'high', dueInDays: 15, dependsOn: 'P003-T01', docStatus: 'approved', backupSuccessor: null, backupTraining: 'untrained', amountDueInr: 30500, statuses: { 7: 'not_due', 30: 'blocked_dependency', 90: 'blocked_dependency' } },
      { taskId: 'P003-T09', title: 'Review supplier / service obligations', category: 'operational', priority: 'high', dueInDays: 21, dependsOn: 'P003-T05', docStatus: 'stale', backupSuccessor: 'P003-S2', backupTraining: 'ready', amountDueInr: 29300, statuses: { 7: 'not_due', 30: 'blocked_knowledge', 90: 'blocked_knowledge' } },
      { taskId: 'P003-T10', title: 'Prepare compliance / annual admin documents', category: 'operational', priority: 'medium', dueInDays: 31, dependsOn: 'P003-T06', docStatus: 'stale', backupSuccessor: 'P003-S3', backupTraining: 'ready', amountDueInr: 0, statuses: { 7: 'not_due', 30: 'not_due', 90: 'blocked_dependency' } },
      { taskId: 'P003-T11', title: 'Review upcoming renewal', category: 'insurance', priority: 'medium', dueInDays: 47, dependsOn: 'P003-T03', docStatus: 'approved', backupSuccessor: 'P003-S3', backupTraining: 'ready', amountDueInr: 12900, statuses: { 7: 'not_due', 30: 'not_due', 90: 'transferable' } },
      { taskId: 'P003-T12', title: 'Prepare handover summary', category: 'continuity', priority: 'low', dueInDays: 77, dependsOn: 'P003-T05', docStatus: 'stale', backupSuccessor: 'P003-S2', backupTraining: 'ready', amountDueInr: 0, statuses: { 7: 'not_due', 30: 'not_due', 90: 'blocked_knowledge' } },
    ],
  },
];

export interface InsuranceRagPreview {
  id: string;
  label: string;
  query: string;
  status: 'answered_with_citations' | 'insufficient_information';
  summary: string;
  citations: Array<{
    noteId: string;
    sourceId: string;
    issuer: string;
    locator: string;
    sourceUrl: string;
    retrievedOn: string;
    manifestStatus: 'downloaded' | 'not_downloaded';
  }>;
}

export const INSURANCE_RAG_PREVIEWS: InsuranceRagPreview[] = [
  {
    id: 'lic-forms',
    label: 'LIC Claim Forms',
    query: 'Which claim form applies for an LIC death claim, and when does Form 3783A apply?',
    status: 'answered_with_citations',
    summary:
      'LIC public forms guidance distinguishes Form 3783 as the standard death-claim form and Form 3783A as an alternative in specified circumstances (including a three-year policy-duration condition). Obtain current requirements directly from the servicing branch.',
    citations: [
      {
        noteId: 'RAG004',
        sourceId: 'LIC03',
        issuer: 'LIC',
        locator: 'Blank form 3783, scanned PDF',
        sourceUrl: 'https://web.licindia.in/documents/d/guest/form-no-3783-claim-form_a',
        retrievedOn: '2026-12-23',
        manifestStatus: 'downloaded',
      },
      {
        noteId: 'RAG008',
        sourceId: 'LIC06',
        issuer: 'LIC',
        locator: 'Claims Under Regular Life Insurance Policies / Death Claims',
        sourceUrl: 'https://web.licindia.in/en/web/guest/download-forms',
        retrievedOn: '2026-12-23',
        manifestStatus: 'downloaded',
      },
    ],
  },
  {
    id: 'irdai-grievance',
    label: 'IRDAI Escalation',
    query: 'How should a family escalate an unresolved claim complaint with IRDAI?',
    status: 'answered_with_citations',
    summary:
      'Raise the complaint with the insurer first and record the acknowledgement. If unresolved or unsatisfactory, consult IRDAI Bima Bharosa to track via the complaint token. VIZHI organizes references only and never acts as the regulator.',
    citations: [
      {
        noteId: 'RAG012',
        sourceId: 'IRDAI01',
        issuer: 'IRDAI',
        locator: 'FAQ questions 1-3',
        sourceUrl: 'https://bimabharosa.irdai.gov.in/Home/FAQ',
        retrievedOn: '2026-12-23',
        manifestStatus: 'downloaded',
      },
      {
        noteId: 'RAG013',
        sourceId: 'IRDAI01',
        issuer: 'IRDAI',
        locator: 'FAQ question 4',
        sourceUrl: 'https://bimabharosa.irdai.gov.in/Home/FAQ',
        retrievedOn: '2026-12-23',
        manifestStatus: 'downloaded',
      },
    ],
  },
  {
    id: 'sbi-unavailable',
    label: 'Missing Source (SBI01)',
    query: 'What are the exact payout riders for SBI Life Smart Fortune Builder (UIN 111L142V01)?',
    status: 'insufficient_information',
    summary:
      'Insufficient information in indexed InsuranceCorpus. Source SBI01 is recorded as not_downloaded in source_manifest.json because the expected file was inaccessible. VIZHI refuses to fabricate policy terms and escalates to the official insurer URL.',
    citations: [
      {
        noteId: 'MANIFEST-ONLY',
        sourceId: 'SBI01',
        issuer: 'SBI Life',
        locator: 'UIN 111L142V01 (not downloaded)',
        sourceUrl: 'https://corpweb.sbilife.co.in/smart-fortune-builder-pd-v01',
        retrievedOn: '2026-12-23',
        manifestStatus: 'not_downloaded',
      },
    ],
  },
];

export const P001_RECOVERY_SAMPLE = [
  {
    taskId: 'P001-T01',
    title: 'Locate account summary',
    reason: 'blocked_authority',
    recommendation: 'Confirm authority and assign an approved backup',
    priority: 'high' as const,
    dueInDays: 1,
    requiresHumanApproval: true,
    externalActionAllowed: false,
  },
  {
    taskId: 'P001-T03',
    title: 'Review insurance file',
    reason: 'blocked_authority',
    recommendation: 'Confirm authority and assign an approved backup',
    priority: 'high' as const,
    dueInDays: 2,
    requiresHumanApproval: true,
    externalActionAllowed: false,
  },
  {
    taskId: 'P001-T05',
    title: 'Notify approved contacts',
    reason: 'blocked_authority',
    recommendation: 'Confirm authority and assign an approved backup',
    priority: 'high' as const,
    dueInDays: 3,
    requiresHumanApproval: true,
    externalActionAllowed: false,
  },
  {
    taskId: 'P001-T02',
    title: 'Review household bills',
    reason: 'blocked_dependency',
    recommendation: 'Resolve prerequisite task (P001-T01) before progressing',
    priority: 'high' as const,
    dueInDays: 6,
    requiresHumanApproval: true,
    externalActionAllowed: false,
  },
];
