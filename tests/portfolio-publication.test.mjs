import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { exampleProfile } from '../src/data/samplePortfolios.js'
import { preparePublication } from '../src/lib/portfolio/publication.js'
import { getNavigationPlan } from '../src/lib/portfolio/navigation.js'

function draft(id, persona = 'Developer') {
  return {
    id,
    source: 'Example',
    status: 'draft',
    furthest: 4,
    createdAt: '2026-01-01T00:00:00.000Z',
    data: exampleProfile(persona),
  }
}

test('publishing synchronously updates the selected record without changing other portfolios', () => {
  const current = draft('mine')
  const other = draft('other', 'Designer')
  const result = preparePublication(
    [current, other],
    current.id,
    current.data,
    '2026-02-01T00:00:00.000Z',
  )
  assert.equal(result.record.status, 'published')
  assert.equal(result.record.furthest, 5)
  assert.equal(result.record.createdAt, current.createdAt)
  assert.equal(result.record.updatedAt, '2026-02-01T00:00:00.000Z')
  assert.equal(result.records[1], other)
  assert.equal(current.status, 'draft')
})

test('republishing preserves the ID and URL slug and does not duplicate history', () => {
  const current = draft('mine')
  const first = preparePublication([current], current.id, current.data)
  const second = preparePublication(first.records, current.id, {
    ...first.record.data,
    about: 'An updated story.',
  })
  assert.equal(second.records.length, 1)
  assert.equal(second.record.id, current.id)
  assert.equal(second.record.data.slug, current.data.slug)
  assert.equal(second.record.data.about, 'An updated story.')
})

test('all steps stay accessible after publication, including stale busy-state inputs', () => {
  const current = draft('mine')
  preparePublication([current], current.id, current.data)
  for (const view of ['analysis', 'content', 'customize', 'share']) {
    assert.ok(getNavigationPlan(view, { hasRecord: true, publishing: true }))
  }
})

test('invalid publication never mutates records or fabricates a published record', () => {
  const current = draft('mine')
  const records = [current]
  assert.throws(() => preparePublication(records, 'missing', current.data), /select a portfolio/)
  assert.throws(() => preparePublication(records, 'mine', { ...current.data, name: '' }), /name/)
  assert.equal(current.status, 'draft')
})

test('the publish action cannot leave a timer lock or open an obstructing preview', () => {
  const source = fs.readFileSync('src/hooks/usePortfolioApp.js', 'utf8')
  const publish = source.slice(
    source.indexOf('  function publish()'),
    source.indexOf('  function duplicate('),
  )
  assert.ok(publish.includes('setPreview(null)'))
  assert.ok(!publish.includes('setTimeout'))
  assert.ok(!publish.includes('setPreview({'))
  assert.ok(
    !fs.readFileSync('src/components/layout/JourneyStepper.jsx', 'utf8').includes('disabled='),
  )
})
