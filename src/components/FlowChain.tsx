import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import type { WorkflowStep } from '../types'

export type FlowTone = 'light' | 'dark' | 'accent' | 'done'

export interface FlowChainProps {
  steps: WorkflowStep[]
  tone?: FlowTone
  numbered?: boolean
  compact?: boolean
}

const stepToneClass: Record<FlowTone, string> = {
  light: 'border-navy-200 bg-white text-navy-800',
  dark: 'border-white/15 bg-white/[0.06] text-white',
  accent: 'border-accent-200 bg-accent-50 text-accent-800',
  done: 'border-status-doneBorder bg-status-doneSoft text-status-done',
}

const arrowToneClass: Record<FlowTone, string> = {
  light: 'text-navy-300',
  dark: 'text-white/35',
  accent: 'text-accent-400',
  done: 'text-status-done/50',
}

export function FlowChain({
  steps,
  tone = 'light',
  numbered = false,
  compact = false,
}: FlowChainProps) {
  return (
    <div className="flex flex-wrap items-stretch gap-2 sm:gap-2.5">
      {steps.map((step: WorkflowStep, index: number) => (
        <div key={step.id} className="flex items-stretch gap-2 sm:gap-2.5">
          {index > 0 ? (
            <div className="flex items-center">
              <ArrowRight
                className={`h-3.5 w-3.5 ${arrowToneClass[tone]}`}
                strokeWidth={2.25}
                aria-hidden="true"
              />
            </div>
          ) : null}

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: 0.4,
              delay: index * 0.06,
              ease: 'easeOut',
            }}
            className={`flex items-center gap-2 rounded-lg border font-medium shadow-sm ${
              stepToneClass[tone]
            } ${
              compact
                ? 'px-3 py-2 text-[12px]'
                : 'px-3.5 py-2.5 text-[12px] sm:px-4 sm:text-[13px]'
            }`}
          >
            {numbered ? (
              <span className="text-[10px] font-semibold tabular-nums opacity-55">
                {String(index + 1).padStart(2, '0')}
              </span>
            ) : null}
            <span className="whitespace-nowrap">{step.label}</span>
          </motion.div>
        </div>
      ))}
    </div>
  )
}

export default FlowChain
