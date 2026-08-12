import { Maximize2, Minimize2 } from 'lucide-react'
import { company, sectionList } from '../data/projects'
import type { SectionEntry } from '../types'

export interface DeckHeaderProps {
  activeIndex: number
  total: number
  isPresenting: boolean
  onTogglePresentation: () => void
  onHome: () => void
}

export function DeckHeader({
  activeIndex,
  total,
  isPresenting,
  onTogglePresentation,
  onHome,
}: DeckHeaderProps) {
  const active: SectionEntry | undefined = sectionList[activeIndex]
  const progress = total > 1 ? ((activeIndex + 1) / total) * 100 : 100

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
      <div className="pointer-events-auto border-b border-navy-950/[0.07] bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 w-full max-w-[1240px] items-center justify-between gap-4 px-6 sm:px-10 lg:px-14">
          <button
            type="button"
            onClick={onHome}
            className="flex items-center gap-3 rounded-md text-left transition-opacity hover:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
            aria-label="Go to first slide"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-navy-950 text-[11px] font-bold tracking-tight text-white">
              G
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="text-[12.5px] font-semibold text-navy-950">
                {company.shortName}
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-navy-400">
                {company.title}
              </span>
            </span>
          </button>

          <div className="hidden min-w-0 flex-1 items-center justify-center md:flex">
            <p className="truncate text-[12px] font-medium text-navy-500">
              <span className="tabular-nums text-navy-400">
                {active ? active.number : '01'}
              </span>
              <span className="mx-2 text-navy-200">/</span>
              <span className="text-navy-800">
                {active ? active.title : ''}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[12px] font-semibold tabular-nums text-navy-500">
              {String(activeIndex + 1).padStart(2, '0')}
              <span className="mx-1 font-normal text-navy-300">/</span>
              {String(total).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={onTogglePresentation}
              className="flex h-8 w-8 items-center justify-center rounded-md border border-navy-200 bg-white text-navy-600 transition-colors hover:border-navy-300 hover:text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
              aria-label={
                isPresenting ? 'Exit presentation mode' : 'Enter presentation mode'
              }
              title={
                isPresenting
                  ? 'Exit presentation mode (F)'
                  : 'Presentation mode (F)'
              }
            >
              {isPresenting ? (
                <Minimize2 className="h-3.5 w-3.5" strokeWidth={2} />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" strokeWidth={2} />
              )}
            </button>
          </div>
        </div>

        <div className="h-[2px] w-full bg-navy-100">
          <div
            className="h-full bg-accent-500 transition-[width] duration-500 ease-out"
            style={{ width: `${progress}%` }}
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={total}
            aria-valuenow={activeIndex + 1}
            aria-label="Presentation progress"
          />
        </div>
      </div>
    </header>
  )
}

export default DeckHeader
