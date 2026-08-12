import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import Slide from '../components/Slide'
import SlideHeading from '../components/SlideHeading'
import StatCard from '../components/StatCard'
import {
  categories,
  executiveStatement,
  getInitiativesByCategory,
  statusMeta,
  summary,
} from '../data/projects'
import type { Category, Initiative, Status } from '../types'

interface StatDefinition {
  key: string
  value: number
  label: string
  accentClass: string
  emphasis: boolean
}

const stats: StatDefinition[] = [
  {
    key: 'total',
    value: summary.total,
    label: 'Total Initiative',
    accentClass: 'bg-accent-500',
    emphasis: true,
  },
  {
    key: 'done',
    value: summary.done,
    label: 'Done',
    accentClass: statusMeta.done.dotClass,
    emphasis: false,
  },
  {
    key: 'on-progress',
    value: summary.onProgress,
    label: 'On Progress',
    accentClass: statusMeta['on-progress'].dotClass,
    emphasis: false,
  },
  {
    key: 'not-started',
    value: summary.notStarted,
    label: 'Not Started',
    accentClass: statusMeta['not-started'].dotClass,
    emphasis: false,
  },
]

const statusSegments: Status[] = ['done', 'on-progress', 'not-started']

const segmentValue = (status: Status): number => {
  if (status === 'done') return summary.done
  if (status === 'on-progress') return summary.onProgress
  return summary.notStarted
}

export function Slide02ExecutiveSummary() {
  return (
    <Slide id="slide-02-executive-summary" tone="muted">
      <SlideHeading
        eyebrow="02 · Executive Summary"
        title="Where the portfolio stands today"
        subtitle="Sixteen initiatives across business process, platform, people, and internal systems — tracked by delivery status, not by estimated percentage."
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map((stat: StatDefinition, index: number) => (
          <StatCard
            key={stat.key}
            value={stat.value}
            label={stat.label}
            accentClass={stat.accentClass}
            emphasis={stat.emphasis}
            index={index}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
        className="mt-4 rounded-2xl border border-navy-100 bg-white p-5 shadow-card sm:p-6"
      >
        <div className="flex items-center justify-between gap-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-400">
            Status Distribution
          </p>
          <div className="hidden items-center gap-4 sm:flex">
            {statusSegments.map((status: Status) => (
              <span
                key={status}
                className="flex items-center gap-1.5 text-[11.5px] font-medium text-navy-600"
              >
                <span
                  className={`h-2 w-2 rounded-full ${statusMeta[status].dotClass}`}
                />
                {statusMeta[status].label}
                <span className="tabular-nums text-navy-400">
                  {segmentValue(status)}
                </span>
              </span>
            ))}
          </div>
        </div>

        <div className="mt-3.5 flex h-2.5 w-full overflow-hidden rounded-full bg-navy-100">
          {statusSegments.map((status: Status, index: number) => (
            <motion.span
              key={status}
              initial={{ width: 0 }}
              whileInView={{
                width: `${(segmentValue(status) / summary.total) * 100}%`,
              }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.7,
                delay: 0.2 + index * 0.1,
                ease: 'easeOut',
              }}
              className={`h-full ${statusMeta[status].dotClass}`}
            />
          ))}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-navy-100 pt-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category: Category) => {
            const items: Initiative[] = getInitiativesByCategory(category.id)
            return (
              <div key={category.id}>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-navy-400">
                  {category.shortLabel}
                </p>
                <p className="mt-1 text-[20px] font-semibold tabular-nums text-navy-950">
                  {items.length}
                </p>
              </div>
            )
          })}
        </div>
      </motion.div>

      <motion.blockquote
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.25, ease: 'easeOut' }}
        className="mt-4 flex gap-4 rounded-2xl border border-navy-900/10 bg-navy-950 p-5 sm:p-6"
      >
        <Quote
          className="hidden h-5 w-5 shrink-0 text-accent-400 sm:block"
          strokeWidth={2}
          aria-hidden="true"
        />
        <p className="text-[14.5px] leading-relaxed text-navy-100 sm:text-[16px]">
          {executiveStatement}
        </p>
      </motion.blockquote>
    </Slide>
  )
}

export default Slide02ExecutiveSummary
