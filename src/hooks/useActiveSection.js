import { useEffect, useState } from 'react'

export function useActiveSection(defaultSectionId = 'home') {
  const [activeSection, setActiveSection] = useState(defaultSectionId)

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('section[id]'))
    if (!sections.length) return

    let rafId = 0

    const computeActive = () => {
      const anchorY = window.innerHeight * 0.35
      const currentY = window.scrollY + anchorY

      let nextActive = sections[0]?.id ?? defaultSectionId
      let lastAbove = nextActive

      for (const section of sections) {
        const top = section.offsetTop
        const bottom = top + section.offsetHeight

        if (currentY >= top && currentY < bottom) {
          nextActive = section.id
          break
        }

        if (currentY >= top) {
          lastAbove = section.id
        }
      }

      if (!nextActive) nextActive = lastAbove
      setActiveSection((prev) => (prev === nextActive ? prev : nextActive))
    }

    const onScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(computeActive)
    }

    computeActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [defaultSectionId])

  return activeSection
}
