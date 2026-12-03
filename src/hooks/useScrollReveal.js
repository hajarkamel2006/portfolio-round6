'use client'
import { useEffect } from 'react'

// One observer serves sections, cards, and newly rendered panels throughout a view.
// Content stays readable without JavaScript, IntersectionObserver, or motion support.
export default function useScrollReveal(containerRef, view = 'page') {
  useEffect(() => {
    const root = containerRef.current
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!root || preference.matches || !('IntersectionObserver' in window)) return
    const selector = '[data-reveal], [data-reveal-group] > *'
    const registered = new Set()
    let reduced = false

    function reveal(element) {
      element.dataset.revealState = 'visible'
      observer.unobserve(element)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) reveal(entry.target)
      },
      { threshold: 0, rootMargin: '0px 0px -28px 0px' },
    )

    function register(element) {
      if (reduced || registered.has(element) || element.closest('[data-no-reveal]')) return
      registered.add(element)
      element.classList.add('scroll-reveal')
      element.dataset.revealOrder = String((registered.size - 1) % 4)
      element.dataset.revealState = 'pending'
      const bounds = element.getBoundingClientRect()
      if (bounds.top < window.innerHeight - 28 && bounds.bottom > 0) reveal(element)
      else observer.observe(element)
    }

    function scan(branch) {
      if (!(branch instanceof Element)) return
      if (branch.matches(selector)) register(branch)
      branch.querySelectorAll(selector).forEach(register)
    }
    scan(root)

    const mutations = new MutationObserver((changes) => {
      for (const change of changes) change.addedNodes.forEach(scan)
    })
    mutations.observe(root, { childList: true, subtree: true })

    function showFocusedContent(event) {
      let element = event.target
      while (element instanceof Element && root.contains(element)) {
        if (element.dataset.revealState === 'pending') reveal(element)
        element = element.parentElement
      }
    }
    function respectPreference(event) {
      reduced = event.matches
      if (reduced) registered.forEach(reveal)
    }
    root.addEventListener('focusin', showFocusedContent)
    preference.addEventListener('change', respectPreference)
    return () => {
      observer.disconnect()
      mutations.disconnect()
      root.removeEventListener('focusin', showFocusedContent)
      preference.removeEventListener('change', respectPreference)
      registered.forEach((element) => {
        element.classList.remove('scroll-reveal')
        delete element.dataset.revealState
        delete element.dataset.revealOrder
      })
    }
  }, [containerRef, view])
}
