import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import Slide from '../components/Slide'
import SlideHeading from '../components/SlideHeading'
import StatusBadge from '../components/StatusBadge'
import FlowChain from '../components/FlowChain'
import {
  getInitiativesByCategory,
  spkWorkflow,
  statusMeta,
} from '../data/projects'
import type { Initiative } from '../types'

const processInitiatives: Initiative[] = getInitiativesByCategory(
  'business-process',
)

export function Slide04BusinessProcess() {
  return (
    <Slide id="slide-04-business-process" tone="light">
      <SlideHeading
        eyebrow="04 · Business Process"
        title="Business Process"
        subtitle="The commercial and operational backbone. SPK is complete end to end; SPA and SPH are in progress, Finance is next in line."
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {processInitiatives.map((initiative: Initiative, index: number) => {
          const meta = statusMeta[initiative.status]
          return (
            <motion.article
              key={initiative.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.07, ease: 'easeOut' }}
              className="relative overflow-hidden rounded-2xl border border-navy-100 bg-white p-5 shadow-card"
            >
              <span
                className={`absolute inset-x-0 top-0 h-[3px] ${meta.dotClass}`}
                aria-hidden="true"
              />
              <h3 className="text-[22px] font-semibold tracking-tight text-navy-950">
                {initiative.name}
              </h3>
              <p className="mt-2 min-h-[38px] text-[12.5px] leading-relaxed text-navy-500">
                {initiative.description}
              </p>
              <div className="mt-4">
                <StatusBadge status={initiative.status} uppercase />
              </div>
            </motion.article>
          )
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
        className="mt-5 rounded-2xl border border-status-doneBorder bg-status-doneSoft/60 p-5 sm:mt-6 sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-status-done">
              SPK Workflow
            </p>
            <p className="mt-1.5 text-[13px] text-navy-600">
              Work order tracked from intake through to payment.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-status-done/25 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-status-done">
            <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.25} />
            End-to-End Process Completed
          </span>
        </div>

        <FlowChain steps={spkWorkflow} tone="done" numbered />
      </motion.div>
    </Slide>
  )
}

export default Slide04BusinessProcess
