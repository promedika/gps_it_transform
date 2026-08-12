import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export interface PanelProps {
  title: string
  caption?: string
  children: ReactNode
  index?: number
  tone?: 'light' | 'dark'
  accentClass?: string
}

export function Panel({
  title,
  caption,
  children,
  index = 0,
  tone = 'light',
  accentClass,
}: PanelProps) {
  const isDark = tone === 'dark'

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
      className={`relative flex h-full flex-col overflow-hidden rounded-2xl border p-5 sm:p-6 ${
        isDark
          ? 'border-white/10 bg-white/[0.04] text-white'
          : 'border-navy-100 bg-white text-navy-900 shadow-card'
      }`}
    >
      {accentClass ? (
        <span
          className={`absolute inset-x-0 top-0 h-[3px] ${accentClass}`}
          aria-hidden="true"
        />
      ) : null}
      <div className="mb-4">
        <h3
          className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
            isDark ? 'text-accent-300' : 'text-navy-400'
          }`}
        >
          {title}
        </h3>
        {caption ? (
          <p
            className={`mt-1.5 text-[13px] leading-relaxed ${
              isDark ? 'text-navy-200' : 'text-navy-500'
            }`}
          >
            {caption}
          </p>
        ) : null}
      </div>
      <div className="flex-1">{children}</div>
    </motion.div>
  )
}

export default Panel
