import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Slide from '../components/Slide'
import SlideHeading from '../components/SlideHeading'
import { evolutionStages } from '../data/projects'
import type { EvolutionStage } from '../types'

export function Slide06SIMGPSEvolution() {
  return (
    <Slide id="slide-06-simgps-evolution" tone="light">
      <SlideHeading
        eyebrow="06 · SIMGPS Evolution"
        title="SIMGPS Evolution"
        subtitle="How the platform grows from an internal system into a commercial digital product. Stages that have not started are marked as future direction."
        action={
          <div className="flex flex-wrap items-center gap-3 text-[11.5px] font-medium text-navy-600">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-status-progress" />
              Current stage
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-navy-300" />
              Future Direction
            </span>
          </div>
        }
      />

      <div>
        <ol className="grid grid-cols-1 gap-3 pb-2 sm:grid-cols-2 lg:grid-cols-3">
          {evolutionStages.map((stage: EvolutionStage, index: number) => (
            <motion.li
              key={stage.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: index * 0.07,
                ease: 'easeOut',
              }}
              className={`relative flex h-full flex-col overflow-hidden rounded-2xl border p-5 ${
                stage.future
                  ? 'border-dashed border-navy-200 bg-navy-50/60'
                  : 'border-navy-100 bg-white shadow-card'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className={`text-[11px] font-semibold tabular-nums tracking-[0.16em] ${
                    stage.future ? 'text-navy-400' : 'text-accent-600'
                  }`}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                {stage.future ? (
                  <span className="rounded-full border border-navy-200 bg-white px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.14em] text-navy-500">
                    Future Direction
                  </span>
                ) : (
                  <span className="rounded-full border border-status-progressBorder bg-status-progressSoft px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.14em] text-status-progress">
                    Active
                  </span>
                )}
              </div>

              <h3
                className={`mt-3 text-[17px] font-semibold leading-snug tracking-tight ${
                  stage.future ? 'text-navy-700' : 'text-navy-950'
                }`}
              >
                {stage.label}
              </h3>
              <p className="mt-2 text-[12.5px] leading-relaxed text-navy-500">
                {stage.caption}
              </p>

              {index < evolutionStages.length - 1 ? (
                <div className="mt-4 flex items-center gap-2 border-t border-navy-100 pt-3 text-[10.5px] font-medium uppercase tracking-[0.14em] text-navy-400">
                  <ArrowRight className="h-3 w-3" strokeWidth={2.25} />
                  {evolutionStages[index + 1].label}
                </div>
              ) : (
                <div className="mt-4 border-t border-navy-100 pt-3 text-[10.5px] font-medium uppercase tracking-[0.14em] text-navy-400">
                  End state
                </div>
              )}
            </motion.li>
          ))}
        </ol>
      </div>
    </Slide>
  )
}

export default Slide06SIMGPSEvolution
