export const workspaceThemes = [
  { id: 'cream', name: 'Soft Daylight Cream', detail: 'A little warmth. A little room to think.' },
  { id: 'grid', name: 'Subtle Grid Slate', detail: 'A quiet canvas for your next big idea.' },
  { id: 'aurora', name: 'Aurora Pastel Glow', detail: 'For stories with a colorful side.' },
  { id: 'sand', name: 'Warm Sand', detail: 'Grounded, calm, and unmistakably you.' },
  { id: 'white', name: 'Crisp Minimal White', detail: 'Just you and your best work.' },
]

export const accentColorPalettes = [
  { id: 'violet', name: 'Soft Violet', hex: '#8b5cf6', swatchClass: 'bg-violet-500' },
  { id: 'blue', name: 'Cobalt Blue', hex: '#2563eb', swatchClass: 'bg-blue-600' },
  { id: 'emerald', name: 'Fresh Emerald', hex: '#059669', swatchClass: 'bg-emerald-600' },
  { id: 'rose', name: 'Warm Rose', hex: '#f43f5e', swatchClass: 'bg-rose-500' },
]
export const colors = accentColorPalettes.map((palette) => palette.id)
export const colorClasses = Object.fromEntries(
  accentColorPalettes.map((palette) => [palette.id, palette.swatchClass]),
)
export const templates = ['Modern', 'Classic', 'Minimal', 'Editorial', 'Spotlight', 'Timeline']
export const templateNotes = {
  Modern: 'Neon Dusk: dark glow, gradients, glass cards.',
  Classic: 'Ivory Gold: warm paper, serif, gold frame.',
  Minimal: 'Pop Brutal: bold yellow, thick outlines, colorful chips.',
  Editorial: 'Magazine: big red cover, black and cream.',
  Spotlight: 'Sunset: coral-to-violet hero, soft rounded cards.',
  Timeline: 'Ocean: teal banner, mint canvas, project timeline.',
}
// Each template has its own motion set. "Calm" is the shared still option, so saved
// portfolios keep working. Older saves used Fluid and Playful: they map to the
// template's first and last moving option.
export const templateMotions = {
  Modern: [
    { id: 'Calm', note: 'Still glow. Nothing moves unless you hover.' },
    { id: 'Aurora', note: 'Neon orbs drift while sections fade in out of the blur.' },
    { id: 'Pulse', note: 'Headline and cards breathe with a neon glow.' },
    { id: 'Glitch', note: 'Sections snap in with a quick digital jitter.' },
  ],
  Classic: [
    { id: 'Calm', note: 'Still paper. Nothing moves unless you hover.' },
    { id: 'Unfold', note: 'Sections unfold downward like a fresh page.' },
    { id: 'Shimmer', note: 'A gold shine sweeps across the frame and chips.' },
    { id: 'Seal', note: 'Your seal stamps in, then the page fades up.' },
  ],
  Minimal: [
    { id: 'Calm', note: 'Still and bold. Nothing moves unless you hover.' },
    { id: 'Stamp', note: 'Blocks slam down like a rubber stamp.' },
    { id: 'Sticker', note: 'Chips pop on one by one, shapes keep spinning.' },
    { id: 'Shuffle', note: 'Cards slide in from alternating sides.' },
  ],
  Editorial: [
    { id: 'Calm', note: 'Still print. Nothing moves unless you hover.' },
    { id: 'Curtain', note: 'The red cover wipes down, then pages wipe in.' },
    { id: 'Headline', note: 'The headline rises and the sun climbs the cover.' },
    { id: 'Press', note: 'Pages slide out of the press, hard-edged.' },
  ],
  Spotlight: [
    { id: 'Calm', note: 'Still sunset. Nothing moves unless you hover.' },
    { id: 'Sunrise', note: 'The hero colors shift like a slow sunrise.' },
    { id: 'Float', note: 'Cards bob softly, one after another.' },
    { id: 'Bloom', note: 'Cards bloom open and your avatar glows.' },
  ],
  Timeline: [
    { id: 'Calm', note: 'Still shore. Nothing moves unless you hover.' },
    { id: 'Ripple', note: 'Sections ripple in from the side in sequence.' },
    { id: 'Tide', note: 'The banner flows like a tide and rings breathe.' },
    { id: 'Rail', note: 'Timeline dots pop in as cards slide along the rail.' },
  ],
}
export const motionLabels = {
  Calm: 'Calm', Aurora: 'Aurora Drift', Pulse: 'Neon Pulse', Glitch: 'Glitch In',
  Unfold: 'Page Unfold', Shimmer: 'Gilded Shimmer', Seal: 'Wax Seal',
  Stamp: 'Stamp Slam', Sticker: 'Sticker Pop', Shuffle: 'Slide Shuffle',
  Curtain: 'Curtain Wipe', Headline: 'Headline Rise', Press: 'Press Run',
  Sunrise: 'Sunrise Glow', Float: 'Soft Float', Bloom: 'Bloom',
  Ripple: 'Ripple In', Tide: 'Tide Flow', Rail: 'Rail Draw',
}
const legacyMotion = { Fluid: 1, Playful: 3 }
export const motionsFor = (template) => templateMotions[template] || templateMotions.Modern
export const motions = [...new Set(Object.values(templateMotions).flat().map((m) => m.id)), 'Fluid', 'Playful']
export const motionNotes = Object.fromEntries(
  Object.values(templateMotions).flat().map((m) => [m.id, m.note]),
)
// Always returns an option that exists for this template.
export function resolveMotion(template, motion) {
  const list = motionsFor(template)
  if (list.some((m) => m.id === motion)) return motion
  if (motion in legacyMotion) return list[legacyMotion[motion]].id
  return 'Calm'
}
// Switching template keeps the same slot (still stays still, moving stays moving).
export function motionForTemplateSwitch(fromTemplate, motion, toTemplate) {
  const idx = Math.max(0, motionsFor(fromTemplate).findIndex((m) => m.id === resolveMotion(fromTemplate, motion)))
  return motionsFor(toTemplate)[idx].id
}
