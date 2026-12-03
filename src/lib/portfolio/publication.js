import { availableSlug } from './experience.js'
import { cleanPortfolio } from './validation.js'
import { workspaceThemes } from '../../data/themesAndBackgrounds.js'

// Local publishing is a synchronous state transition, not a simulated network job.
export function preparePublication(records, currentId, data, now = new Date().toISOString()) {
  const current = records.find((record) => record.id === currentId)
  if (!current) throw new Error('Create or select a portfolio before publishing.')
  if (!availableSlug(data.slug, records, currentId))
    throw new Error('Choose an available portfolio name before publishing.')
  const record = {
    ...current,
    data: {
      ...cleanPortfolio(data),
      canvas: workspaceThemes.some((theme) => theme.id === data.canvas) ? data.canvas : 'cream',
      persona: data.persona || 'Developer',
    },
    status: 'published',
    furthest: 5,
    updatedAt: now,
  }
  return { record, records: records.map((item) => (item.id === currentId ? record : item)) }
}
