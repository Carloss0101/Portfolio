import { useEffect } from 'react'

function usePortfolioAnimations() {
  useEffect(() => {
    const tracks = [...document.querySelectorAll('[data-track]')].map((element) => ({
      element,
      characters: [...element.querySelectorAll('.c')],
    }))
    const marquee = document.getElementById('mq')

    function update() {
      const viewportHeight = window.innerHeight

      tracks.forEach(({ element, characters }) => {
        const bounds = element.getBoundingClientRect()
        const progress = Math.min(
          1,
          Math.max(0, -bounds.top / Math.max(1, bounds.height - viewportHeight)),
        )
        const activeCharacters = Math.round(
          Math.min(1, progress * 1.25) * characters.length,
        )

        characters.forEach((character, index) => {
          character.classList.toggle('on', index < activeCharacters)
        })
      })

      if (marquee) {
        const loopWidth = marquee.scrollWidth / 2
        if (loopWidth > 0) {
          marquee.style.transform = `translateX(-${(window.scrollY * 0.6) % loopWidth}px)`
        }
      }
    }

    function revealVisibleElements(entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in')
        }
      })
    }

    const observer = new IntersectionObserver(revealVisibleElements, {
      threshold: 0.2,
    })

    document.querySelectorAll('.fade').forEach((element) => observer.observe(element))
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()

    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      observer.disconnect()
    }
  }, [])
}

export default usePortfolioAnimations
