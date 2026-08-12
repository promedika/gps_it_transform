import type {
  AiAgentInput,
  Category,
  Company,
  Domain,
  EvolutionStage,
  FocusItem,
  Initiative,
  PriorityGroup,
  SectionEntry,
  Status,
  StatusMeta,
  Summary,
  TransformationStage,
  WorkflowStep,
} from '../types'

/* -------------------------------------------------------------------------- */
/* Brand                                                                      */
/* -------------------------------------------------------------------------- */

export const company: Company = {
  legalName: 'PT Global Promedika Services',
  shortName: 'PT GPS',
  title: 'IT & Digital Transformation',
  subtitle: 'Project Monitoring',
  date: 'August 2026',
}

/* -------------------------------------------------------------------------- */
/* Status vocabulary                                                          */
/* -------------------------------------------------------------------------- */

export const statusMeta: Record<Status, StatusMeta> = {
  done: {
    id: 'done',
    label: 'Done',
    badgeClass: 'bg-status-doneSoft text-status-done border-status-doneBorder',
    dotClass: 'bg-status-done',
    surfaceClass: 'bg-status-doneSoft',
  },
  'on-progress': {
    id: 'on-progress',
    label: 'On Progress',
    badgeClass:
      'bg-status-progressSoft text-status-progress border-status-progressBorder',
    dotClass: 'bg-status-progress',
    surfaceClass: 'bg-status-progressSoft',
  },
  'not-started': {
    id: 'not-started',
    label: 'Not Started',
    badgeClass: 'bg-status-idleSoft text-status-idle border-status-idleBorder',
    dotClass: 'bg-status-idle',
    surfaceClass: 'bg-status-idleSoft',
  },
}

export const statusOrder: Status[] = ['done', 'on-progress', 'not-started']

/* -------------------------------------------------------------------------- */
/* Categories                                                                 */
/* -------------------------------------------------------------------------- */

export const categories: Category[] = [
  {
    id: 'business-process',
    label: 'Business Process',
    shortLabel: 'Business Process',
  },
  { id: 'simgps', label: 'SIMGPS', shortLabel: 'SIMGPS' },
  { id: 'lk-digital', label: 'LK Digital', shortLabel: 'LK Digital' },
  { id: 'hris', label: 'HRIS', shortLabel: 'HRIS' },
  { id: 'it-system', label: 'IT System', shortLabel: 'IT System' },
  { id: 'ai-agent', label: 'AI Agent', shortLabel: 'AI Agent' },
]

/* -------------------------------------------------------------------------- */
/* Initiatives — the single source of truth (16 total)                        */
/* -------------------------------------------------------------------------- */

export const allInitiatives: Initiative[] = [
  {
    id: 'bp-spa',
    name: 'SPA',
    category: 'business-process',
    status: 'on-progress',
    description: 'Surat Perjanjian Agreement process digitalization.',
  },
  {
    id: 'bp-sph',
    name: 'SPH',
    category: 'business-process',
    status: 'on-progress',
    description: 'Surat Penawaran Harga process digitalization.',
  },
  {
    id: 'bp-spk',
    name: 'SPK',
    category: 'business-process',
    status: 'done',
    description: 'End-to-end work order flow from waiting list to paid.',
  },
  {
    id: 'bp-finance',
    name: 'Finance',
    category: 'business-process',
    status: 'not-started',
    description: 'Finance process digitalization and downstream integration.',
  },
  {
    id: 'simgps-revamp',
    name: 'Revamp',
    category: 'simgps',
    status: 'on-progress',
    description: 'Platform rebuild for the core SIMGPS application.',
  },
  {
    id: 'simgps-android',
    name: 'Android',
    category: 'simgps',
    status: 'on-progress',
    description: 'Mobile access to SIMGPS for field and operational teams.',
  },
  {
    id: 'simgps-aspak-rs',
    name: 'ASPAK RS',
    category: 'simgps',
    status: 'not-started',
    description: 'Hospital equipment data alignment with ASPAK reporting.',
  },
  {
    id: 'simgps-ecatalog',
    name: 'Draft Order eCatalog',
    category: 'simgps',
    status: 'not-started',
    description: 'Draft order preparation aligned to eCatalog procurement.',
  },
  {
    id: 'simgps-ai',
    name: 'Integrasi AI',
    category: 'simgps',
    status: 'not-started',
    description: 'AI capability embedded into the SIMGPS platform.',
  },
  {
    id: 'simgps-haki',
    name: 'HAKI',
    category: 'simgps',
    status: 'not-started',
    description: 'Intellectual property registration for SIMGPS.',
  },
  {
    id: 'simgps-saas',
    name: 'SaaS',
    category: 'simgps',
    status: 'not-started',
    description: 'SIMGPS offered as a commercial digital product.',
  },
  {
    id: 'lk-digitalisasi',
    name: 'Digitalisasi',
    category: 'lk-digital',
    status: 'not-started',
    description: 'Digitalization of LK documentation and workflow.',
  },
  {
    id: 'hris-recruitment',
    name: 'Recruitment End-to-End',
    category: 'hris',
    status: 'on-progress',
    description: 'Request through onboarding in one recruitment flow.',
  },
  {
    id: 'hris-psikotest',
    name: 'Psikotest',
    category: 'hris',
    status: 'not-started',
    description: 'Digital psychometric assessment inside the hiring flow.',
  },
  {
    id: 'it-ticket',
    name: 'Ticket',
    category: 'it-system',
    status: 'not-started',
    description: 'Internal IT service request and incident ticketing.',
  },
  {
    id: 'ai-agent-automation',
    name: 'Otomatisasi Semua Flow',
    category: 'ai-agent',
    status: 'not-started',
    description: 'Agent-driven automation across all business flows.',
  },
]

/* -------------------------------------------------------------------------- */
/* Summary — derived, never hardcoded percentages                             */
/* -------------------------------------------------------------------------- */

const countByStatus = (status: Status): number =>
  allInitiatives.filter((initiative: Initiative) => initiative.status === status)
    .length

export const summary: Summary = {
  total: allInitiatives.length,
  done: countByStatus('done'),
  onProgress: countByStatus('on-progress'),
  notStarted: countByStatus('not-started'),
}

/* -------------------------------------------------------------------------- */
/* Lookup helpers                                                             */
/* -------------------------------------------------------------------------- */

export const initiativeById: Record<string, Initiative> =
  allInitiatives.reduce<Record<string, Initiative>>(
    (accumulator: Record<string, Initiative>, initiative: Initiative) => {
      accumulator[initiative.id] = initiative
      return accumulator
    },
    {},
  )

export function getInitiative(id: string): Initiative | undefined {
  return initiativeById[id]
}

export function getInitiativesByCategory(category: Initiative['category']): Initiative[] {
  return allInitiatives.filter(
    (initiative: Initiative) => initiative.category === category,
  )
}

/* -------------------------------------------------------------------------- */
/* Sections                                                                   */
/* -------------------------------------------------------------------------- */

export const sectionList: SectionEntry[] = [
  { id: 1, number: '01', title: 'Cover', eyebrow: 'Opening' },
  { id: 2, number: '02', title: 'Executive Summary', eyebrow: 'Overview' },
  { id: 3, number: '03', title: 'Project Portfolio', eyebrow: 'Portfolio' },
  { id: 4, number: '04', title: 'Business Process', eyebrow: 'Foundation' },
  { id: 5, number: '05', title: 'SIMGPS', eyebrow: 'Platform' },
  { id: 6, number: '06', title: 'SIMGPS Evolution', eyebrow: 'Roadmap' },
  { id: 7, number: '07', title: 'HRIS & IT System', eyebrow: 'Internal Systems' },
  { id: 8, number: '08', title: 'AI Agent', eyebrow: 'Future Capability' },
  {
    id: 9,
    number: '09',
    title: 'Digital Transformation Maturity',
    eyebrow: 'Maturity Model',
  },
  { id: 10, number: '10', title: 'Project Priority', eyebrow: 'Execution' },
  { id: 11, number: '11', title: 'Next Focus', eyebrow: 'Direction' },
  { id: 12, number: '12', title: 'Closing', eyebrow: 'Closing' },
]

/* -------------------------------------------------------------------------- */
/* Workflows                                                                  */
/* -------------------------------------------------------------------------- */

export const spkWorkflow: WorkflowStep[] = [
  { id: 'spk-waiting-list', label: 'Waiting List' },
  { id: 'spk-on-progress', label: 'On Progress' },
  { id: 'spk-closed-pekerjaan', label: 'Closed Pekerjaan' },
  { id: 'spk-closing-dokumen', label: 'Closing Dokumen' },
  { id: 'spk-invoice-customer', label: 'Invoice Customer' },
  { id: 'spk-paid', label: 'Paid' },
]

export const recruitmentWorkflow: WorkflowStep[] = [
  { id: 'rec-request', label: 'Request' },
  { id: 'rec-recruitment', label: 'Recruitment' },
  { id: 'rec-assessment', label: 'Assessment' },
  { id: 'rec-hiring', label: 'Hiring' },
  { id: 'rec-onboarding', label: 'Onboarding' },
]

export const coverFlow: WorkflowStep[] = [
  { id: 'cover-business-process', label: 'Business Process' },
  { id: 'cover-digital-platform', label: 'Digital Platform' },
  { id: 'cover-data', label: 'Data' },
  { id: 'cover-automation', label: 'Automation' },
  { id: 'cover-ai', label: 'AI' },
]

/* -------------------------------------------------------------------------- */
/* Domains — grouped views used by the domain slides                          */
/* -------------------------------------------------------------------------- */

const toGroupItems = (ids: string[]): Domain['groups'][number]['items'] =>
  ids.map((id: string) => {
    const initiative = initiativeById[id]
    if (!initiative) {
      throw new Error(`Unknown initiative id referenced in domains: ${id}`)
    }
    return {
      initiativeId: initiative.id,
      name: initiative.name,
      status: initiative.status,
    }
  })

export const domains: Domain[] = [
  {
    id: 'business-process',
    label: 'Business Process',
    tagline: 'Digitalizing the core commercial and operational flow.',
    groups: [
      {
        id: 'bp-core',
        label: 'Core Process',
        caption: 'Commercial documents and work orders.',
        items: toGroupItems(['bp-spa', 'bp-sph', 'bp-spk', 'bp-finance']),
      },
    ],
  },
  {
    id: 'simgps',
    label: 'SIMGPS',
    tagline: 'The digital platform for GPS.',
    groups: [
      {
        id: 'simgps-current',
        label: 'Current',
        caption: 'In active development.',
        items: toGroupItems(['simgps-revamp', 'simgps-android']),
      },
      {
        id: 'simgps-next',
        label: 'Next',
        caption: 'Queued platform capability.',
        items: toGroupItems(['simgps-aspak-rs', 'simgps-ecatalog']),
      },
      {
        id: 'simgps-strategic',
        label: 'Strategic',
        caption: 'Longer horizon, product direction.',
        items: toGroupItems(['simgps-ai', 'simgps-haki', 'simgps-saas']),
      },
    ],
  },
  {
    id: 'lk-digital',
    label: 'LK Digital',
    tagline: 'Moving documentation from manual to digital.',
    groups: [
      {
        id: 'lk-core',
        label: 'Scope',
        caption: 'Documentation digitalization.',
        items: toGroupItems(['lk-digitalisasi']),
      },
    ],
  },
  {
    id: 'hris',
    label: 'HRIS',
    tagline: 'One flow from manpower request to onboarding.',
    groups: [
      {
        id: 'hris-core',
        label: 'Scope',
        caption: 'People process digitalization.',
        items: toGroupItems(['hris-recruitment', 'hris-psikotest']),
      },
    ],
  },
  {
    id: 'it-system',
    label: 'IT System',
    tagline: 'Internal service management for IT.',
    groups: [
      {
        id: 'it-core',
        label: 'Scope',
        caption: 'Service desk foundation.',
        items: toGroupItems(['it-ticket']),
      },
    ],
  },
  {
    id: 'ai-agent',
    label: 'AI Agent',
    tagline: 'Automation across business flow.',
    groups: [
      {
        id: 'ai-core',
        label: 'Scope',
        caption: 'Future initiative.',
        items: toGroupItems(['ai-agent-automation']),
      },
    ],
  },
]

/* -------------------------------------------------------------------------- */
/* AI Agent slide                                                             */
/* -------------------------------------------------------------------------- */

export const aiAgentInputs: AiAgentInput[] = [
  {
    id: 'ai-input-business-process',
    label: 'Business Process',
    caption: 'Digitalized commercial and operational flow.',
  },
  {
    id: 'ai-input-integrated-systems',
    label: 'Integrated Systems',
    caption: 'SIMGPS, HRIS, and internal IT systems connected.',
  },
  {
    id: 'ai-input-data',
    label: 'Data',
    caption: 'Consistent operational data across the business.',
  },
]

export const aiAgentFlow: WorkflowStep[] = [
  { id: 'ai-analyze', label: 'Analyze' },
  { id: 'ai-decide', label: 'Decide' },
  { id: 'ai-trigger', label: 'Trigger' },
  { id: 'ai-execute', label: 'Execute' },
  { id: 'ai-monitor', label: 'Monitor' },
]

/* -------------------------------------------------------------------------- */
/* SIMGPS evolution                                                           */
/* -------------------------------------------------------------------------- */

export const evolutionStages: EvolutionStage[] = [
  {
    id: 'evo-internal-system',
    label: 'Internal System',
    caption: 'SIMGPS as an internal operational application.',
    future: false,
  },
  {
    id: 'evo-integrated-platform',
    label: 'Integrated Platform',
    caption: 'Connected modules across business process.',
    future: false,
  },
  {
    id: 'evo-data-intelligence',
    label: 'Data & Intelligence',
    caption: 'Operational data turned into management insight.',
    future: true,
  },
  {
    id: 'evo-ai-capability',
    label: 'AI Capability',
    caption: 'AI embedded into platform workflow.',
    future: true,
  },
  {
    id: 'evo-digital-product',
    label: 'Digital Product',
    caption: 'Platform packaged as a product with protected IP.',
    future: true,
  },
  {
    id: 'evo-saas',
    label: 'SaaS',
    caption: 'Multi-tenant commercial delivery model.',
    future: true,
  },
]

/* -------------------------------------------------------------------------- */
/* Maturity model                                                             */
/* -------------------------------------------------------------------------- */

export const transformationStages: TransformationStage[] = [
  {
    id: 'maturity-digitalization',
    number: '01',
    title: 'Digitalization',
    from: 'Manual',
    to: 'Digital',
    caption: 'Paper and manual handling replaced by digital process.',
  },
  {
    id: 'maturity-integration',
    number: '02',
    title: 'Integration',
    from: 'Separate Systems',
    to: 'Connected Systems',
    caption: 'Systems exchange data instead of standing alone.',
  },
  {
    id: 'maturity-intelligence',
    number: '03',
    title: 'Intelligence',
    from: 'Data',
    to: 'Insight',
    caption: 'Operational data becomes management visibility.',
  },
  {
    id: 'maturity-automation',
    number: '04',
    title: 'Automation',
    from: 'Insight',
    to: 'Action',
    caption: 'Decisions trigger action without manual handover.',
  },
  {
    id: 'maturity-ai-driven',
    number: '05',
    title: 'AI-Driven Operation',
    from: 'AI Agent',
    to: 'Automated Workflow',
    caption: 'Agents run and monitor the workflow end to end.',
  },
]

/* -------------------------------------------------------------------------- */
/* Priority                                                                   */
/* -------------------------------------------------------------------------- */

export const priorityGroups: PriorityGroup[] = [
  {
    id: 'complete',
    label: 'Complete',
    caption: 'Delivered end to end.',
    initiativeIds: ['bp-spk'],
  },
  {
    id: 'continue',
    label: 'Continue',
    caption: 'Running now — finish these first.',
    initiativeIds: [
      'bp-spa',
      'bp-sph',
      'simgps-revamp',
      'simgps-android',
      'hris-recruitment',
    ],
  },
  {
    id: 'start',
    label: 'Start',
    caption: 'Priority initiatives to begin.',
    initiativeIds: [
      'bp-finance',
      'simgps-aspak-rs',
      'simgps-ecatalog',
      'lk-digitalisasi',
      'hris-psikotest',
      'it-ticket',
    ],
  },
  {
    id: 'strategic',
    label: 'Strategic',
    caption: 'Longer horizon, prepared ahead of time.',
    initiativeIds: [
      'simgps-ai',
      'simgps-haki',
      'simgps-saas',
      'ai-agent-automation',
    ],
  },
]

/* -------------------------------------------------------------------------- */
/* Next focus                                                                 */
/* -------------------------------------------------------------------------- */

export const focusItems: FocusItem[] = [
  {
    id: 'focus-01',
    number: '01',
    label: 'Complete ongoing initiatives',
    caption: 'Close out the five initiatives already in progress.',
  },
  {
    id: 'focus-02',
    number: '02',
    label: 'Accelerate SIMGPS development',
    caption: 'Revamp and Android as the platform backbone.',
  },
  {
    id: 'focus-03',
    number: '03',
    label: 'Start priority digitalization initiatives',
    caption: 'Finance, ASPAK RS, eCatalog, and LK Digital.',
  },
  {
    id: 'focus-04',
    number: '04',
    label: 'Strengthen internal digital systems',
    caption: 'HRIS coverage and IT ticketing for internal service.',
  },
  {
    id: 'focus-05',
    number: '05',
    label: 'Prepare AI and automation foundation',
    caption: 'Process, integration, and data readiness before AI.',
  },
]

/* -------------------------------------------------------------------------- */
/* Copy used across slides                                                    */
/* -------------------------------------------------------------------------- */

export const executiveStatement =
  'Digital transformation is moving from process digitalization toward integrated platforms, automation, and future AI capabilities.'

export const coverHeadline =
  'Transforming GPS Into a Digital Business Ecosystem'

export const coverSubtitle =
  'From digital processes to integrated systems, intelligent automation, and future-ready business capabilities.'

export const closingHeadlineTop = 'From Digitalization'
export const closingHeadlineBottom = 'To Intelligent Business'

export const closingSubtitle =
  'Building the technology foundation for operational excellence, management visibility, automation, and future digital growth.'
