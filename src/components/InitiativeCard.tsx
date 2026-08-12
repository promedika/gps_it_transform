import { motion } from 'framer-motion'
import { categories, statusMeta } from '../data/projects'
import type { Category, Initiative } from '../types'
import StatusBadge from './StatusBadge'

export interface InitiativeCardProps {
  initiative: Initiative
  index?: number
  showCategory?: boolean
  showDescription?: boolean
}

const categoryLabel = (id: Initiative['category']): string => {
  const match = categories.find((category: Category) => category.id === id)
  return match ? match.label : id
}

export function InitiativeCard({
  initiative,
  index = 0,
  showCategory = true,
  showDescription = true,
}: InitiativeCardProps) {
  const meta = statusMeta[initiative.status]

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: 0.3,
        delay: Math.min(index * 0.025, 0.2),
        ease: 'easeOut',
      }}
      className="compact-card group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-navy-100 bg-white p-3.5 shadow-card transition-shadow duration-300 hover:shadow-lift"
    >
      <span
        className={`absolute inset-x-0 top-0 h-[3px] ${meta.dotClass}`}
        aria-hidden="true"
      />
      <div>
        {showCategory ? (
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-navy-400">
            {categoryLabel(initiative.category)}
          </p>
        ) : null}
        <h3 className="mt-1 text-[15px] font-semibold leading-snug text-navy-950">
          {initiative.name}
        </h3>
        {showDescription ? (
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-navy-500">
            {initiative.description}
          </p>
        ) : null}
      </div>
      <div className="mt-3">
        <StatusBadge status={initiative.status} />
      </div>
    </motion.article>
  )
}

export default InitiativeCard
