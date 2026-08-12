import { motion } from 'framer-motion'
import { LifeBuoy, Users } from 'lucide-react'
import Slide from '../components/Slide'
import SlideHeading from '../components/SlideHeading'
import StatusBadge from '../components/StatusBadge'
import FlowChain from '../components/FlowChain'
import { getInitiative, recruitmentWorkflow } from '../data/projects'
import type { Initiative } from '../types'

const recruitment: Initiative | undefined = getInitiative('hris-recruitment')
const psikotest: Initiative | undefined = getInitiative('hris-psikotest')
const ticket: Initiative | undefined = getInitiative('it-ticket')

export function Slide07HRISIT() {
  return (
    <Slide id="slide-07-hris-it-system" tone="muted">
      <SlideHeading
        eyebrow="07 · HRIS & IT System"
        title="HRIS & IT System"
        subtitle="Internal systems that support the people process and IT service delivery across the organization."
      />

      <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col rounded-2xl border border-navy-100 bg-white p-5 shadow-card sm:p-6 lg:col-span-2"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-50">
              <Users className="h-4 w-4 text-accent-600" strokeWidth={2} />
            </span>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-400">
              HRIS
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-navy-100 pb-4">
            <h3 className="text-[20px] font-semibold tracking-tight text-navy-950 sm:text-[24px]">
              {recruitment ? recruitment.name : 'Recruitment End-to-End'}
            </h3>
            <StatusBadge
              status={recruitment ? recruitment.status : 'on-progress'}
              size="md"
              uppercase
            />
          </div>

          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-400">
            Workflow
          </p>
          <div className="mt-3">
            <FlowChain steps={recruitmentWorkflow} tone="accent" numbered />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-navy-100 bg-navy-50/70 px-4 py-3.5">
            <div>
              <p className="text-[14.5px] font-semibold text-navy-950">
                {psikotest ? psikotest.name : 'Psikotest'}
              </p>
              <p className="mt-0.5 text-[12px] text-navy-500">
                {psikotest
                  ? psikotest.description
                  : 'Digital psychometric assessment inside the hiring flow.'}
              </p>
            </div>
            <StatusBadge
              status={psikotest ? psikotest.status : 'not-started'}
              uppercase
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          className="flex flex-col rounded-2xl border border-navy-100 bg-white p-5 shadow-card sm:p-6"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-50">
              <LifeBuoy className="h-4 w-4 text-navy-600" strokeWidth={2} />
            </span>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-400">
              IT System
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-navy-100 pb-4">
            <h3 className="text-[20px] font-semibold tracking-tight text-navy-950 sm:text-[24px]">
              {ticket ? ticket.name : 'Ticket'}
            </h3>
            <StatusBadge
              status={ticket ? ticket.status : 'not-started'}
              size="md"
              uppercase
            />
          </div>

          <p className="mt-4 flex-1 text-[13px] leading-relaxed text-navy-500">
            {ticket
              ? ticket.description
              : 'Internal IT service request and incident ticketing.'}{' '}
            A single intake point gives IT visibility on demand, response time,
            and recurring issues across the business.
          </p>
        </motion.div>
      </div>
    </Slide>
  )
}

export default Slide07HRISIT
