import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { templates, templateNotes } from '../src/data/themesAndBackgrounds.js'

const css = fs.readFileSync('src/app/(frontend)/styles.css', 'utf8')

test('every template is a full design with its own background and palette', () => {
  const backgrounds = new Set()
  for (const name of templates) {
    const cls = `.template-${name.toLowerCase()}{`
    assert.ok(css.includes(cls), `${name} needs its own palette rule`)
    const rule = css.slice(css.indexOf(cls), css.indexOf('}', css.indexOf(cls)))
    const bg = /--bg:([^;]+)/.exec(rule)?.[1]
    assert.ok(bg, `${name} must define --bg`)
    backgrounds.add(bg)
    assert.ok(templateNotes[name], `${name} needs a note`)
  }
  assert.equal(backgrounds.size, templates.length, 'template backgrounds must all differ')
})

test('template thumbnails are self-contained in dark mode', () => {
  assert.ok(css.includes('.dark [data-testid^="template-"]'))
})
