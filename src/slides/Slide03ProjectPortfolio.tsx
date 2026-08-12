import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Slide from '../components/Slide'
import SlideHeading from '../components/SlideHeading'
import InitiativeCard from '../components/InitiativeCard'
import { allInitiatives, categories, statusMeta } from '../data/projects'
import type { Category, CategoryId, Initiative, Status } from '../types'

type FilterId = CategoryId | 'all'

interface FilterOption {
  id: FilterId
  label: string
  count: number
}

const legendStatuses: Status[] = ['done', 'on-progress', 'not-started']

export function Slide03ProjectPortfolio() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all')

  const filters: FilterOption[] = useMemo(() => {
    const base: FilterOption[] = [
      { id: 'all', label: 'All', count: allInitiatives.length },
    ]
    const rest: FilterOption[] = categories.map((category: Category) => ({
      id: category.id,
      label: category.label,
      count: allInitiatives.filter(
        (initiative: Initiative) => initiative.category === category.id,
      ).length,
    }))
    return base.concat(rest)
  }, [])

  const visible: Initiative[] = useMemo(() => {
    if (activeFilter === 'all') return allInitiatives
    return allInitiatives.filter(
      (initiative: Initiative) => initiative.category === activeFilter,
    )
  }, [activeFilter])

  return (
    <Slide id="slide-03-project-portfolio" tone="light">
      <SlideHeading
        eyebrow="03 · Project Portfolio"
        title="Project Portfolio"
        subtitle="Every initiative currently tracked by IT, grouped by domain and marked with its delivery status."
        action={
          <div className="flex flex-wrap items-center gap-3">
            {legendStatuses.map((status: Status) => (
              <span
                key={status}
                className="flex items-center gap-1.5 text-[11.5px] font-medium text-navy-600"
              >
                <span
                  className={`h-2 w-2 rounded-full ${statusMeta[status].dotClass}`}
                />
                {statusMeta[status].label}
              </span>
            ))}
          </div>
        }
      />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="mb-4 flex flex-wrap gap-2"
      >
        {filters.map((filter: FilterOption) => {
          const isActive = filter.id === activeFilter
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              className={`compact-chip inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-[12.5px] font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 ${
                isActive
                  ? 'border-navy-950 bg-navy-950 text-white shadow-card'
                  : 'border-navy-200 bg-white text-navy-600 hover:border-navy-300 hover:text-navy-900'
              }`}
              aria-pressed={isActive}
            >
              {filter.label}
              <span
                className={`rounded px-1.5 py-0.5 text-[10.5px] font-semibold tabular-nums ${
                  isActive ? 'bg-white/15 text-white' : 'bg-navy-50 text-navy-500'
                }`}
              >
                {filter.count}
              </span>
            </button>
          )
        })}
      </motion.div>

      <div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((initiative: Initiative, index: number) => (
              <InitiativeCard
                key={initiative.id}
                initiative={initiative}
                index={index}
                showDescription={activeFilter !== 'all'}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </Slide>
  )
}

export default Slide03ProjectPortfolio
