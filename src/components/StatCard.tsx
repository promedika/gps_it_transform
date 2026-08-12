import { motion } from 'framer-motion'

export interface StatCardProps {
  value: number
  label: string
  accentClass: string
  index?: number
  emphasis?: boolean
}

export function StatCard({
  value,
  label,
  accentClass,
  index = 0,
  emphasis = false,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      className={`relative overflow-hidden rounded-2xl border p-5 sm:p-6 ${
        emphasis
          ? 'border-navy-200 bg-navy-950 text-white shadow-lift'
          : 'border-navy-100 bg-white text-navy-950 shadow-card'
      }`}
    >
      <span
        className={`absolute left-0 top-0 h-full w-[3px] ${accentClass}`}
        aria-hidden="true"
      />
      <p
        className={`text-[40px] font-semibold leading-none tracking-tightest tabular-nums sm:text-[52px] ${
          emphasis ? 'text-white' : 'text-navy-950'
        }`}
      >
        {value}
      </p>
      <p
        className={`mt-3 text-[11px] font-semibold uppercase tracking-[0.16em] ${
          emphasis ? 'text-navy-200' : 'text-navy-500'
        }`}
      >
        {label}
      </p>
    </motion.div>
  )
}

export default StatCard
