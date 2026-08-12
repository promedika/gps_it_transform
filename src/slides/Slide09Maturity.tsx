import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Slide from '../components/Slide'
import SlideHeading from '../components/SlideHeading'
import { transformationStages } from '../data/projects'
import type { TransformationStage } from '../types'

export function Slide09Maturity() {
  return (
    <Slide id="slide-09-maturity" tone="light">
      <SlideHeading
        eyebrow="09 · Maturity Model"
        title="Digital Transformation Maturity"
        subtitle="Five stages describing how GPS moves from manual handling to AI-driven operation. Each stage depends on the one before it."
      />

      <div>
        <ol className="flex flex-col gap-2.5 pb-2">
          {transformationStages.map(
            (stage: TransformationStage, index: number) => (
              <motion.li
                key={stage.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.07,
                  ease: 'easeOut',
                }}
                className="group grid grid-cols-1 items-center gap-3 rounded-2xl border border-navy-100 bg-white px-5 py-4 shadow-card transition-shadow hover:shadow-lift sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-5"
              >
                <div className="flex items-center gap-3">
                  <span className="text-[22px] font-semibold tabular-nums tracking-tight text-navy-200 transition-colors group-hover:text-accent-400 sm:text-[26px]">
                    {stage.number}
                  </span>
                  <span
                    className="hidden h-9 w-px bg-navy-100 sm:block"
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h3 className="text-[16px] font-semibold uppercase tracking-[0.1em] text-navy-950 sm:text-[17px]">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-navy-500">
                    {stage.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 rounded-xl border border-navy-100 bg-navy-50/70 px-3.5 py-2.5">
                  <span className="whitespace-nowrap text-[12.5px] font-medium text-navy-600">
                    {stage.from}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-accent-500"
                    strokeWidth={2.25}
                    aria-hidden="true"
                  />
                  <span className="whitespace-nowrap text-[12.5px] font-semibold text-navy-950">
                    {stage.to}
                  </span>
                </div>
              </motion.li>
            ),
          )}
        </ol>
      </div>
    </Slide>
  )
}

export default Slide09Maturity
