import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export interface SlideHeadingProps {
  eyebrow: string
  title: string
  subtitle?: string
  tone?: 'light' | 'dark'
  action?: ReactNode
}

export function SlideHeading({
  eyebrow,
  title,
  subtitle,
  tone = 'light',
  action,
}: SlideHeadingProps) {
  const isDark = tone === 'dark'

  return (
    <motion.header
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="slide-head mb-6 flex flex-col gap-4 lg:mb-8 lg:flex-row lg:items-end lg:justify-between"
    >
      <div className="max-w-3xl">
        <p
          className={
            isDark
              ? 'text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-300'
              : 'eyebrow'
          }
        >
          {eyebrow}
        </p>
        <h2
          className={`slide-title slide-head-sub mt-3 text-[30px] font-semibold leading-[1.1] tracking-tightest sm:text-[38px] lg:text-[46px] ${
            isDark ? 'text-white' : 'text-navy-950'
          }`}
        >
          {title}
        </h2>
        {subtitle ? (
          <p
            className={`slide-head-sub mt-3 max-w-2xl text-[15px] leading-relaxed sm:text-base ${
              isDark ? 'text-navy-200' : 'text-navy-600'
            }`}
          >
            {subtitle}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </motion.header>
  )
}

export default SlideHeading
