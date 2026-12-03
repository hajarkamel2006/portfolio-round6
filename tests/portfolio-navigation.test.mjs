import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { getNavigationPlan } from '../src/lib/portfolio/navigation.js'
import { journeySteps } from '../src/data/journeySteps.js'

test('Analysis, Editor, Publish, and Live & Share can be opened on a fresh visit', () => {
  for (const view of ['analysis', 'content', 'customize', 'share']) {
    const plan = getNavigationPlan(view)
    assert.ok(plan, `${view} must not be locked`)
    assert.equal(plan.needsExample, true)
    assert.equal(plan.next, view)
  }
})

test('existing portfolios are preserved when navigating directly between steps', () => {
  for (const [view] of journeySteps) {
    const plan = getNavigationPlan(view, { hasRecord: true })
    assert.ok(plan)
    assert.equal(plan.needsExample, false)
  }
})

test('only a newly explored analysis starts progress; sharing never auto-publishes', () => {
  assert.equal(getNavigationPlan('analysis').runAnalysis, true)
  assert.equal(getNavigationPlan('analysis', { hasRecord: true }).runAnalysis, false)
  assert.equal(getNavigationPlan('share').runAnalysis, false)
  assert.equal('publish' in getNavigationPlan('share'), false)
  for (const view of ['home', 'source', 'examples', 'history'])
    assert.equal(getNavigationPlan(view).needsExample, false)
})

test('navigation never inherits a publishing lock and rejects unknown views', () => {
  assert.ok(getNavigationPlan('content', { publishing: true }))
  assert.equal(getNavigationPlan('not-a-view'), null)
  const source = fs.readFileSync('src/components/layout/JourneyStepper.jsx', 'utf8')
  assert.ok(!source.includes('disabled={index > furthest'))
  assert.ok(!source.includes('disabled='))
})

test('motion includes viewport observation, progressive enhancement, and reduced-motion fallbacks', () => {
  const hook = fs.readFileSync('src/hooks/useScrollReveal.js', 'utf8')
  assert.ok(hook.includes('IntersectionObserver'))
  assert.ok(hook.includes('MutationObserver'))
  assert.ok(hook.includes('prefers-reduced-motion'))
  assert.ok(hook.includes('observer.disconnect()'))
  const css = fs.readFileSync('src/app/(frontend)/styles.css', 'utf8')
  for (const animation of ['page-arrival', 'section-arrival', 'canvas-float', 'canvas-flow'])
    assert.ok(css.includes(`@keyframes ${animation}`))
  assert.ok(css.includes(".scroll-reveal[data-reveal-state='pending']"))
})
