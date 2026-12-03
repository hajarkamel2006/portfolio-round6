'use client'
import { sectionNames } from '../../lib/portfolio/validation.js'
import { Switch } from '../shared/ui.jsx'

const labels = {
  about: 'Bio',
  skills: 'Skills',
  projects: 'Projects',
  experience: 'Experience',
  education: 'Education',
}

export default function SectionVisibilityToggles({ data, setData }) {
  function toggle(section, visible) {
    setData((current) => ({ ...current, sections: { ...current.sections, [section]: visible } }))
  }
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-3">
      {sectionNames.map((section) => (
        <div className="flex items-center gap-2" key={section}>
          <Switch
            label={`Show ${labels[section]} section`}
            checked={data.sections?.[section] !== false}
            onChange={(value) => toggle(section, value)}
          />
          <span className="text-[13px] text-slate-500">{labels[section]}</span>
        </div>
      ))}
    </div>
  )
}
