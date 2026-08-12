import { sectionList } from '../data/projects'
import type { SectionEntry } from '../types'

export interface SectionRailProps {
  activeIndex: number
  onSelect: (index: number) => void
}

export function SectionRail({ activeIndex, onSelect }: SectionRailProps) {
  return (
    <nav
      className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2.5 lg:flex"
      aria-label="Slide navigation"
    >
      {sectionList.map((section: SectionEntry, index: number) => {
        const isActive = index === activeIndex
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => onSelect(index)}
            className="group flex items-center gap-2.5 focus:outline-none"
            aria-label={`Go to slide ${section.number}: ${section.title}`}
            aria-current={isActive ? 'true' : undefined}
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? 'h-5 w-[3px] bg-accent-500'
                  : 'h-[3px] w-[3px] bg-navy-300 group-hover:bg-navy-500'
              }`}
            />
            <span
              className={`whitespace-nowrap rounded-md border border-navy-950/[0.07] bg-white/95 px-2 py-1 text-[10.5px] font-medium text-navy-700 opacity-0 shadow-card backdrop-blur transition-opacity duration-200 group-hover:opacity-100 ${
                isActive ? 'text-navy-950' : ''
              }`}
            >
              {section.number} · {section.title}
            </span>
          </button>
        )
      })}
    </nav>
  )
}

export default SectionRail
