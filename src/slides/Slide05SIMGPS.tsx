import { motion } from 'framer-motion'
import { Boxes } from 'lucide-react'
import Slide from '../components/Slide'
import SlideHeading from '../components/SlideHeading'
import StatusBadge from '../components/StatusBadge'
import Panel from '../components/Panel'
import { domains } from '../data/projects'
import type { Domain, DomainGroup, DomainGroupItem } from '../types'

const simgpsDomain: Domain | undefined = domains.find(
  (domain: Domain) => domain.id === 'simgps',
)

const groupAccent: Record<string, string> = {
  'simgps-current': 'bg-status-progress',
  'simgps-next': 'bg-navy-400',
  'simgps-strategic': 'bg-navy-800',
}

export function Slide05SIMGPS() {
  const groups: DomainGroup[] = simgpsDomain ? simgpsDomain.groups : []

  return (
    <Slide id="slide-05-simgps" tone="muted">
      <SlideHeading
        eyebrow="05 · SIMGPS"
        title="SIMGPS"
        subtitle="The Digital Platform for GPS — one system carrying operational process, mobile access, compliance reporting, and future product capability."
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="mb-4 flex flex-col items-center gap-4 rounded-2xl border border-navy-900/10 bg-navy-950 px-6 py-6 text-center sm:mb-5 sm:flex-row sm:text-left"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
          <Boxes className="h-5 w-5 text-accent-300" strokeWidth={1.9} />
        </span>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-300">
            Central Platform
          </p>
          <p className="mt-1.5 text-[15px] leading-relaxed text-navy-100 sm:text-[16px]">
            SIMGPS is the single platform where business process, data, and
            future intelligence converge — every other initiative connects back
            to it.
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-3">
        {groups.map((group: DomainGroup, index: number) => (
          <Panel
            key={group.id}
            title={group.label}
            caption={group.caption}
            index={index}
            accentClass={groupAccent[group.id] ?? 'bg-navy-300'}
          >
            <ul className="flex flex-col gap-2.5">
              {group.items.map((item: DomainGroupItem) => (
                <li
                  key={item.initiativeId}
                  className="flex items-center justify-between gap-3 rounded-lg border border-navy-100 bg-navy-50/60 px-3.5 py-3"
                >
                  <span className="text-[14px] font-semibold text-navy-950">
                    {item.name}
                  </span>
                  <StatusBadge status={item.status} />
                </li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>
    </Slide>
  )
}

export default Slide05SIMGPS
