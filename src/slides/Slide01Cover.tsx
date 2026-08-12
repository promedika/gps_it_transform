import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown, LayoutGrid } from 'lucide-react'
import Slide from '../components/Slide'
import FlowChain from '../components/FlowChain'
import {
  company,
  coverFlow,
  coverHeadline,
  coverSubtitle,
} from '../data/projects'

export interface Slide01CoverProps {
  onPrimary: () => void
  onSecondary: () => void
}

export function Slide01Cover({ onPrimary, onSecondary }: Slide01CoverProps) {
  return (
    <Slide id="slide-01-cover" tone="dark">
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute inset-0 grid-backdrop-dark opacity-70" />
        <div className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-accent-600/20 blur-[120px]" />
        <div className="absolute -bottom-52 -left-32 h-[440px] w-[440px] rounded-full bg-accent-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 flex w-full flex-1 flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="flex flex-wrap items-center gap-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-200">
            {company.legalName}
          </span>
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-navy-300">
            {company.date}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: 'easeOut' }}
          className="mt-7 max-w-4xl text-[34px] font-semibold leading-[1.06] tracking-tightest text-white sm:text-[50px] lg:text-[64px]"
        >
          {coverHeadline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18, ease: 'easeOut' }}
          className="mt-6 max-w-2xl text-[15px] leading-relaxed text-navy-200 sm:text-[17px]"
        >
          {coverSubtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28, ease: 'easeOut' }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <button
            type="button"
            onClick={onPrimary}
            className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-[13.5px] font-semibold text-navy-950 transition-all hover:bg-navy-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
          >
            View Transformation
            <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
          </button>
          <button
            type="button"
            onClick={onSecondary}
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-[13.5px] font-semibold text-white transition-all hover:border-white/40 hover:bg-white/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
          >
            <LayoutGrid className="h-4 w-4" strokeWidth={2} />
            Project Monitoring
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
          className="mt-12 border-t border-white/10 pt-7"
        >
          <p className="mb-4 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-navy-400">
            Transformation Path
          </p>
          <FlowChain steps={coverFlow} tone="dark" />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 sm:flex"
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-navy-400">
          Scroll or press ↓
        </span>
        <ChevronDown
          className="h-4 w-4 animate-bounce text-navy-400"
          strokeWidth={2}
        />
      </motion.div>
    </Slide>
  )
}

export default Slide01Cover
