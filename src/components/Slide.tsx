import type { ReactNode } from 'react'

export type SlideTone = 'light' | 'muted' | 'dark'

export interface SlideProps {
  id: string
  tone?: SlideTone
  children: ReactNode
  /** Removes the default max-width shell for full-bleed layouts. */
  fullBleed?: boolean
}

const toneClass: Record<SlideTone, string> = {
  light: 'bg-white text-navy-900',
  muted: 'bg-navy-50 text-navy-900',
  dark: 'bg-navy-950 text-white',
}

/**
 * A single full-viewport slide.
 *
 * The outer section owns the scroll-snap alignment. The inner wrapper scrolls
 * on its own when a slide is taller than the viewport (small screens), while
 * `min-h-full` keeps the content vertically centred whenever it does fit.
 */
export function Slide({
  id,
  tone = 'light',
  children,
  fullBleed = false,
}: SlideProps) {
  return (
    <section
      id={id}
      className={`slide-snap relative h-[100dvh] w-full shrink-0 overflow-hidden ${toneClass[tone]}`}
    >
      <div className="h-full w-full overflow-y-auto overscroll-contain">
        <div
          className={
            fullBleed
              ? 'relative flex min-h-full w-full flex-col'
              : 'slide-shell relative mx-auto flex min-h-full w-full max-w-[1240px] flex-col justify-center px-6 pb-12 pt-[76px] sm:px-10 lg:px-14 lg:pb-14 lg:pt-[84px]'
          }
        >
          {children}
        </div>
      </div>
    </section>
  )
}

export default Slide
