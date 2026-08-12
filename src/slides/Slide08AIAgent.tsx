import { motion } from 'framer-motion'
import { ArrowDown, Cpu, Plus } from 'lucide-react'
import Slide from '../components/Slide'
import SlideHeading from '../components/SlideHeading'
import StatusBadge from '../components/StatusBadge'
import FlowChain from '../components/FlowChain'
import { aiAgentFlow, aiAgentInputs, getInitiative } from '../data/projects'
import type { AiAgentInput, Initiative } from '../types'

const aiAgent: Initiative | undefined = getInitiative('ai-agent-automation')

export function Slide08AIAgent() {
  return (
    <Slide id="slide-08-ai-agent" tone="dark">
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute inset-0 grid-backdrop-dark opacity-60" />
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-600/12 blur-[130px]" />
      </div>

      <div className="relative z-10 flex flex-col">
        <SlideHeading
          eyebrow="08 · AI Agent"
          title="AI Agent"
          subtitle="Automation Across Business Flow — a future capability that becomes possible once process, systems, and data are in place."
          tone="dark"
          action={
            <StatusBadge
              status={aiAgent ? aiAgent.status : 'not-started'}
              size="md"
              uppercase
            />
          }
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {aiAgentInputs.map((input: AiAgentInput, index: number) => (
            <motion.div
              key={input.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: 'easeOut',
              }}
              className="relative rounded-xl border border-white/12 bg-white/[0.05] p-4"
            >
              <p className="text-[14px] font-semibold text-white">
                {input.label}
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-navy-300">
                {input.caption}
              </p>
              {index < aiAgentInputs.length - 1 ? (
                <Plus
                  className="absolute -right-[13px] top-1/2 hidden h-4 w-4 -translate-y-1/2 text-accent-400 sm:block"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
              ) : null}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="flex justify-center py-3"
        >
          <ArrowDown
            className="h-5 w-5 text-accent-400"
            strokeWidth={2.25}
            aria-hidden="true"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
          className="mx-auto flex w-full max-w-2xl items-center justify-center gap-3 rounded-2xl border border-accent-400/30 bg-accent-500/10 px-6 py-5"
        >
          <Cpu className="h-5 w-5 text-accent-300" strokeWidth={1.9} />
          <span className="text-[18px] font-semibold uppercase tracking-[0.16em] text-white sm:text-[22px]">
            AI Agent
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, delay: 0.35 }}
          className="flex justify-center py-3"
        >
          <ArrowDown
            className="h-5 w-5 text-accent-400"
            strokeWidth={2.25}
            aria-hidden="true"
          />
        </motion.div>

        <div className="flex justify-center">
          <FlowChain steps={aiAgentFlow} tone="dark" />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.4, ease: 'easeOut' }}
          className="mx-auto mt-6 max-w-2xl rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3.5 text-center text-[12.5px] leading-relaxed text-navy-300"
        >
          Positioned as a future initiative. No AI agent is running today — the
          prerequisite is completing process digitalization, system integration,
          and data consistency first.
        </motion.p>
      </div>
    </Slide>
  )
}

export default Slide08AIAgent
