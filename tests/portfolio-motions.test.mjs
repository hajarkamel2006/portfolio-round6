import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { templates, templateMotions, motionsFor, resolveMotion, motionForTemplateSwitch } from '../src/data/themesAndBackgrounds.js'
import { cleanPortfolio } from '../src/lib/portfolio/validation.js'

const css = fs.readFileSync('src/app/(frontend)/styles.css', 'utf8')

test('every template has its own still option plus three moving options not shared with other templates', () => {
  const seen = new Map()
  for (const name of templates) {
    const list = motionsFor(name)
    assert.equal(list.length, 4)
    assert.equal(list[0].id, 'Calm')
    for (const { id } of list.slice(1)) {
      assert.ok(!seen.has(id), `${id} is shared by ${seen.get(id)} and ${name}`)
      seen.set(id, name)
      assert.ok(css.includes(`.motion-${id.toLowerCase()}`), `${id} needs CSS`)
    }
  }
  assert.equal(seen.size, templates.length * 3)
})

test('old saved motions still resolve and unknown ones fall back to Calm', () => {
  assert.equal(resolveMotion('Classic', 'Fluid'), templateMotions.Classic[1].id)
  assert.equal(resolveMotion('Classic', 'Playful'), templateMotions.Classic[3].id)
  assert.equal(resolveMotion('Classic', 'Calm'), 'Calm')
  assert.equal(resolveMotion('Classic', 'Aurora'), 'Calm')
  assert.equal(resolveMotion('Nope', 'Fluid'), templateMotions.Modern[1].id)
})

test('switching template keeps the same slot', () => {
  assert.equal(motionForTemplateSwitch('Modern', 'Glitch', 'Minimal'), 'Shuffle')
  assert.equal(motionForTemplateSwitch('Modern', 'Calm', 'Minimal'), 'Calm')
})

test('reduced motion turns every template motion off', () => {
  assert.match(css, /prefers-reduced-motion:reduce\)\{\s*\.pg-m,\.pg-m \*/)
})
