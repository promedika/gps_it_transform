import { useDeck } from './hooks/useDeck'
import DeckHeader from './components/DeckHeader'
import DeckControls from './components/DeckControls'
import SectionRail from './components/SectionRail'
import { sectionList } from './data/projects'
import Slide01Cover from './slides/Slide01Cover'
import Slide02ExecutiveSummary from './slides/Slide02ExecutiveSummary'
import Slide03ProjectPortfolio from './slides/Slide03ProjectPortfolio'
import Slide04BusinessProcess from './slides/Slide04BusinessProcess'
import Slide05SIMGPS from './slides/Slide05SIMGPS'
import Slide06SIMGPSEvolution from './slides/Slide06SIMGPSEvolution'
import Slide07HRISIT from './slides/Slide07HRISIT'
import Slide08AIAgent from './slides/Slide08AIAgent'
import Slide09Maturity from './slides/Slide09Maturity'
import Slide10Priority from './slides/Slide10Priority'
import Slide11NextFocus from './slides/Slide11NextFocus'
import Slide12Closing from './slides/Slide12Closing'

/** Zero-based slide indexes used by the cover call-to-actions. */
const EXECUTIVE_SUMMARY_INDEX = 1
const PORTFOLIO_INDEX = 2

function App() {
  const deck = useDeck(sectionList.length)

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-white">
      <DeckHeader
        activeIndex={deck.activeIndex}
        total={deck.total}
        isPresenting={deck.isPresenting}
        onTogglePresentation={deck.togglePresentation}
        onHome={deck.first}
      />

      <SectionRail activeIndex={deck.activeIndex} onSelect={deck.goTo} />

      <main
        ref={deck.containerRef}
        className="deck-scroll h-[100dvh] w-full overflow-y-auto"
        tabIndex={-1}
        aria-label="PT GPS IT and Digital Transformation presentation"
      >
        <Slide01Cover
          onPrimary={() => deck.goTo(EXECUTIVE_SUMMARY_INDEX)}
          onSecondary={() => deck.goTo(PORTFOLIO_INDEX)}
        />
        <Slide02ExecutiveSummary />
        <Slide03ProjectPortfolio />
        <Slide04BusinessProcess />
        <Slide05SIMGPS />
        <Slide06SIMGPSEvolution />
        <Slide07HRISIT />
        <Slide08AIAgent />
        <Slide09Maturity />
        <Slide10Priority />
        <Slide11NextFocus />
        <Slide12Closing onRestart={deck.first} />
      </main>

      <DeckControls
        activeIndex={deck.activeIndex}
        total={deck.total}
        onPrevious={deck.previous}
        onNext={deck.next}
      />
    </div>
  )
}

export default App
