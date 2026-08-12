import { motion } from 'framer-motion'
import Slide from '../components/Slide'
import SlideHeading from '../components/SlideHeading'
import { focusItems } from '../data/projects'
import type { FocusItem } from '../types'

export function Slide11NextFocus() {
  return (
    <Slide id="slide-11-next-focus" tone="light">
      <SlideHeading
        eyebrow="11 · Direction"
        title="Next Focus"
        subtitle="Five priorities for the period ahead, in the order they unlock each other."
      />

      <div>
        <ol className="flex flex-col gap-2.5 pb-2">
          {focusItems.map((item: FocusItem, index: number) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: 'easeOut',
              }}
              className="group flex items-start gap-4 rounded-2xl border border-navy-100 bg-white px-5 py-4 shadow-card transition-all hover:border-accent-200 hover:shadow-lift sm:items-center sm:px-6 sm:py-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-950 text-[13px] font-semibold tabular-nums text-white transition-colors group-hover:bg-accent-600">
                {item.number}
              </span>
              <div>
                <h3 className="text-[16px] font-semibold leading-snug tracking-tight text-navy-950 sm:text-[18px]">
                  {item.label}
                </h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-navy-500">
                  {item.caption}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </Slide>
  )
}

export default Slide11NextFocus
