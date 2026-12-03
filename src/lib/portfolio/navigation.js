import { allowedViews, journeySteps } from '../../data/journeySteps.js'

// Exploration should never be gated by how far someone has progressed.
// An example supplies the missing context; publishing still requires consent.
export function getNavigationPlan(next, { hasRecord = false } = {}) {
  if (!allowedViews.includes(next)) return null
  const index = journeySteps.findIndex(([key]) => key === next)
  const needsExample = index >= 2 && !hasRecord
  return { next, index, needsExample, runAnalysis: needsExample && next === 'analysis' }
}
