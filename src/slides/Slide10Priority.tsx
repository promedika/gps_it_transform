import { motion } from 'framer-motion'
import { CheckCircle2, Compass, PlayCircle, Rocket } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Slide from '../components/Slide'
import SlideHeading from '../components/SlideHeading'
import StatusBadge from '../components/StatusBadge'
import { getInitiative, priorityGroups } from '../data/projects'
import type { Initiative, PriorityGroup, PriorityTier } from '../types'

interface TierStyle {
  icon: LucideIcon
  accentClass: string
  iconClass: string
}

const tierStyles: Record<PriorityTier, TierStyle> = {
  complete: {
    icon: CheckCircle2,
    accentClass: 'bg-status-done',
    iconClass: 'bg-status-doneSoft text-status-done',
  },
  continue: {
    icon: PlayCircle,
    accentClass: 'bg-status-progress',
    iconClass: 'bg-status-progressSoft text-status-progress',
  },
  start: {
    icon: Rocket,
    accentClass: 'bg-navy-400',
    iconClass: 'bg-navy-50 text-navy-600',
  },
  strategic: {
    icon: Compass,
    accentClass: 'bg-navy-800',
    iconClass: 'bg-navy-100 text-navy-800',
  },
}

const categoryPrefix: Record<Initiative['category'], string> = {
  'business-process': '',
  simgps: 'SIMGPS ',
  'lk-digital': 'LK Digital ',
  hris: 'HRIS ',
  'it-system': 'IT ',
  'ai-agent': 'AI Agent',
}

const displayName = (initiative: Initiative): string => {
  if (initiative.category === 'ai-agent') return 'AI Agent'
  if (initiative.category === 'lk-digital') return 'LK Digital'
  return `${categoryPrefix[initiative.category]}${initiative.name}`.trim()
}

export function Slide10Priority() {
  return (
    <Slide id="slide-10-priority" tone="muted">
      <SlideHeading
        eyebrow="10 · Execution"
        title="Project Priority"
        subtitle="What is finished, what must be carried through, what should start next, and what is being prepared for the longer horizon."
      />

      <div>
        <div className="grid grid-cols-1 gap-3 pb-2 sm:grid-cols-2 lg:grid-cols-4">
          {priorityGroups.map((group: PriorityGroup, index: number) => {
            const style = tierStyles[group.id]
            const Icon = style.icon
            const items: Initiative[] = group.initiativeIds
              .map((id: string) => getInitiative(id))
              .filter(
                (initiative: Initiative | undefined): initiative is Initiative =>
                  initiative !== undefined,
              )

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: 'easeOut',
                }}
                className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white p-5 shadow-card"
              >
                <span
                  className={`absolute inset-x-0 top-0 h-[3px] ${style.accentClass}`}
                  aria-hidden="true"
                />

                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-lg ${style.iconClass}`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <div>
                    <h3 className="text-[12px] font-bold uppercase tracking-[0.16em] text-navy-950">
                      {group.label}
                    </h3>
                    <p className="text-[11px] tabular-nums text-navy-400">
                      {items.length} initiative{items.length === 1 ? '' : 's'}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-[12px] leading-relaxed text-navy-500">
                  {group.caption}
                </p>

                <ul className="mt-4 flex flex-col gap-2">
                  {items.map((initiative: Initiative) => (
                    <li
                      key={initiative.id}
                      className="flex items-center justify-between gap-2 rounded-lg border border-navy-100 bg-navy-50/60 px-3 py-2.5"
                    >
                      <span className="text-[12.5px] font-medium leading-tight text-navy-900">
                        {displayName(initiative)}
                      </span>
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          initiative.status === 'done'
                            ? 'bg-status-done'
                            : initiative.status === 'on-progress'
                              ? 'bg-status-progress'
                              : 'bg-status-idle'
                        }`}
                        aria-hidden="true"
                      />
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <StatusBadge status="done" />
        <StatusBadge status="on-progress" />
        <StatusBadge status="not-started" />
      </div>
    </Slide>
  )
}

export default Slide10Priority
