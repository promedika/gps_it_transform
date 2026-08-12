import { motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import Slide from '../components/Slide'
import {
  closingHeadlineBottom,
  closingHeadlineTop,
  closingSubtitle,
  company,
  statusMeta,
  summary,
} from '../data/projects'
import type { Status } from '../types'

export interface Slide12ClosingProps {
  onRestart: () => void
}

interface ClosingStat {
  status: Status
  value: number
}

const closingStats: ClosingStat[] = [
  { status: 'done', value: summary.done },
  { status: 'on-progress', value: summary.onProgress },
  { status: 'not-started', value: summary.notStarted },
]

export function Slide12Closing({ onRestart }: Slide12ClosingProps) {
  return (
    <Slide id="slide-12-closing" tone="dark">
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute inset-0 grid-backdrop-dark opacity-60" />
        <div className="absolute -bottom-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent-600/15 blur-[130px]" />
      </div>

      <div className="relative z-10 flex w-full flex-1 flex-col justify-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-300"
        >
          12 · Closing
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
          className="mt-5 max-w-4xl text-[32px] font-semibold uppercase leading-[1.08] tracking-tightest text-white sm:text-[48px] lg:text-[60px]"
        >
          {closingHeadlineTop}
          <br />
          <span className="text-accent-300">{closingHeadlineBottom}</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, delay: 0.16, ease: 'easeOut' }}
          className="mt-6 max-w-2xl text-[15px] leading-relaxed text-navy-200 sm:text-[17px]"
        >
          {closingSubtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, delay: 0.24, ease: 'easeOut' }}
          className="mt-10 grid max-w-2xl grid-cols-3 gap-3"
        >
          {closingStats.map((stat: ClosingStat) => (
            <div
              key={stat.status}
              className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5"
            >
              <p className="text-[26px] font-semibold tabular-nums leading-none text-white">
                {stat.value}
              </p>
              <p className="mt-2 flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-navy-300">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${statusMeta[stat.status].dotClass}`}
                />
                {statusMeta[stat.status].label}
              </p>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.34 }}
          className="mt-12 flex flex-wrap items-end justify-between gap-6 border-t border-white/10 pt-6"
        >
          <div>
            <p className="text-[14px] font-semibold text-white">
              {company.legalName}
            </p>
            <p className="mt-1 text-[11.5px] uppercase tracking-[0.16em] text-navy-400">
              {company.title} · {company.subtitle} · {company.date}
            </p>
          </div>

          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-[12.5px] font-semibold text-white transition-all hover:border-white/40 hover:bg-white/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
          >
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={2.25} />
            Back to start
          </button>
        </motion.div>
      </div>
    </Slide>
  )
}

export default Slide12Closing
