import { useCallback, useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'

export interface DeckController {
  containerRef: RefObject<HTMLDivElement>
  activeIndex: number
  total: number
  isPresenting: boolean
  goTo: (index: number) => void
  next: () => void
  previous: () => void
  first: () => void
  last: () => void
  togglePresentation: () => void
}

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max)

export function useDeck(total: number): DeckController {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [isPresenting, setIsPresenting] = useState<boolean>(false)

  const goTo = useCallback(
    (index: number): void => {
      const container = containerRef.current
      if (!container) return

      const target = clamp(index, 0, total - 1)
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

      container.scrollTo({
        top: target * container.clientHeight,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      })
      setActiveIndex(target)
    },
    [total],
  )

  const next = useCallback((): void => {
    goTo(activeIndex + 1)
  }, [activeIndex, goTo])

  const previous = useCallback((): void => {
    goTo(activeIndex - 1)
  }, [activeIndex, goTo])

  const first = useCallback((): void => {
    goTo(0)
  }, [goTo])

  const last = useCallback((): void => {
    goTo(total - 1)
  }, [goTo, total])

  const togglePresentation = useCallback((): void => {
    const element = document.documentElement

    if (!document.fullscreenElement) {
      void element.requestFullscreen?.().catch(() => {
        /* Fullscreen can be blocked by the browser; the UI state still applies. */
      })
      setIsPresenting(true)
      return
    }

    void document.exitFullscreen?.().catch(() => {
      /* Ignore — exiting fullscreen is best effort. */
    })
    setIsPresenting(false)
  }, [])

  /* Keep the active index in sync with manual scrolling. */
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let frame = 0

    const handleScroll = (): void => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        const height = container.clientHeight
        if (height === 0) return
        const index = clamp(
          Math.round(container.scrollTop / height),
          0,
          total - 1,
        )
        setActiveIndex((current: number) =>
          current === index ? current : index,
        )
      })
    }

    container.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      container.removeEventListener('scroll', handleScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [total])

  /* Keyboard navigation. */
  useEffect(() => {
    const isTypingTarget = (target: EventTarget | null): boolean => {
      if (!(target instanceof HTMLElement)) return false
      const tag = target.tagName.toLowerCase()
      return (
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        target.isContentEditable
      )
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.defaultPrevented || isTypingTarget(event.target)) return

      switch (event.key) {
        case 'ArrowDown':
        case 'ArrowRight':
        case 'PageDown':
        case ' ':
          event.preventDefault()
          next()
          break
        case 'ArrowUp':
        case 'ArrowLeft':
        case 'PageUp':
          event.preventDefault()
          previous()
          break
        case 'Home':
          event.preventDefault()
          first()
          break
        case 'End':
          event.preventDefault()
          last()
          break
        case 'f':
        case 'F':
          event.preventDefault()
          togglePresentation()
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [first, last, next, previous, togglePresentation])

  /* Reflect fullscreen changes triggered outside the app (e.g. Esc). */
  useEffect(() => {
    const handleFullscreenChange = (): void => {
      setIsPresenting(Boolean(document.fullscreenElement))
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () =>
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  /* Keep the current slide aligned when the viewport is resized. */
  useEffect(() => {
    const handleResize = (): void => {
      const container = containerRef.current
      if (!container) return
      container.scrollTo({
        top: activeIndex * container.clientHeight,
        behavior: 'auto',
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [activeIndex])

  return {
    containerRef,
    activeIndex,
    total,
    isPresenting,
    goTo,
    next,
    previous,
    first,
    last,
    togglePresentation,
  }
}
