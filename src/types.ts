/**
 * Shared domain types for the PT GPS IT & Digital Transformation deck.
 * Every slide consumes data typed here — no slide defines its own project data.
 */

export type Status = 'done' | 'on-progress' | 'not-started'

export type CategoryId =
  | 'business-process'
  | 'simgps'
  | 'lk-digital'
  | 'hris'
  | 'it-system'
  | 'ai-agent'

export interface Category {
  id: CategoryId
  label: string
  shortLabel: string
}

export interface Initiative {
  id: string
  name: string
  category: CategoryId
  status: Status
  description: string
}

export interface StatusMeta {
  id: Status
  label: string
  /** Tailwind utility classes for the pill/badge presentation. */
  badgeClass: string
  /** Tailwind utility class for a solid dot / bar in this status colour. */
  dotClass: string
  /** Tailwind utility class for a subtle surface tint in this status colour. */
  surfaceClass: string
}

export interface Summary {
  total: number
  done: number
  onProgress: number
  notStarted: number
}

export interface Company {
  legalName: string
  shortName: string
  title: string
  subtitle: string
  date: string
}

export interface SectionEntry {
  id: number
  /** Two digit label, e.g. "01". */
  number: string
  title: string
  eyebrow: string
}

export interface WorkflowStep {
  id: string
  label: string
}

export interface DomainGroupItem {
  initiativeId: string
  name: string
  status: Status
}

export interface DomainGroup {
  id: string
  label: string
  caption: string
  items: DomainGroupItem[]
}

export interface Domain {
  id: CategoryId
  label: string
  tagline: string
  groups: DomainGroup[]
}

export interface AiAgentInput {
  id: string
  label: string
  caption: string
}

export interface TransformationStage {
  id: string
  number: string
  title: string
  from: string
  to: string
  caption: string
}

export interface EvolutionStage {
  id: string
  label: string
  caption: string
  /** Stages that are not yet running are flagged as future direction. */
  future: boolean
}

export type PriorityTier = 'complete' | 'continue' | 'start' | 'strategic'

export interface PriorityGroup {
  id: PriorityTier
  label: string
  caption: string
  initiativeIds: string[]
}

export interface FocusItem {
  id: string
  number: string
  label: string
  caption: string
}
