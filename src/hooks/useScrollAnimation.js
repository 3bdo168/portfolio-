import { useEffect, useRef } from 'react'

/**
 * useScrollAnimation
 * Returns a ref to attach to any element.
 * When the element enters the viewport, adds the `visible` class.
 * Use with CSS: `.my-el { opacity: 0; transition: opacity 0.6s; } .my-el.visible { opacity: 1; }`
 */
export function useScrollAnimation(options = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          observer.unobserve(el)
        }
      },
      {
        threshold: options.threshold ?? 0.1,
        rootMargin: options.rootMargin ?? '-80px',
      }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [options.threshold, options.rootMargin])

  return ref
}
