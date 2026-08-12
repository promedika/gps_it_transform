import { ChevronDown, ChevronUp } from 'lucide-react'

export interface DeckControlsProps {
  activeIndex: number
  total: number
  onPrevious: () => void
  onNext: () => void
}

export function DeckControls({
  activeIndex,
  total,
  onPrevious,
  onNext,
}: DeckControlsProps) {
  const atStart = activeIndex === 0
  const atEnd = activeIndex === total - 1

  const buttonClass =
    'flex h-9 w-9 items-center justify-center rounded-lg border border-navy-950/10 bg-white/90 text-navy-700 shadow-card backdrop-blur transition-all hover:border-navy-950/20 hover:text-navy-950 disabled:cursor-not-allowed disabled:opacity-35 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2'

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2 sm:bottom-7 sm:right-8">
      <div className="mr-1 hidden rounded-lg border border-navy-950/10 bg-white/90 px-3 py-1.5 text-[11px] font-medium text-navy-500 shadow-card backdrop-blur sm:block">
        <span className="tabular-nums text-navy-900">
          {String(activeIndex + 1).padStart(2, '0')}
        </span>
        <span className="mx-1 text-navy-300">of</span>
        <span className="tabular-nums">{String(total).padStart(2, '0')}</span>
      </div>
      <button
        type="button"
        onClick={onPrevious}
        disabled={atStart}
        className={buttonClass}
        aria-label="Previous slide"
        title="Previous (↑)"
      >
        <ChevronUp className="h-4 w-4" strokeWidth={2.25} />
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={atEnd}
        className={buttonClass}
        aria-label="Next slide"
        title="Next (↓ / Space)"
      >
        <ChevronDown className="h-4 w-4" strokeWidth={2.25} />
      </button>
    </div>
  )
}

export default DeckControls
