import Icon from '../shared/Icon.jsx'
import { safeURL } from '../../lib/portfolio/validation.js'
import { resolveMotion } from '../../data/themesAndBackgrounds.js'
import { contentLang, portfolioLabels } from '../../lib/i18n.js'

const withScheme = (value) => (/^[a-z][a-z0-9+.-]*:/i.test(value) ? value : `https://${value}`)
const detailRows = (data, L) =>
  [
    [L.Location, data.location, null],
    [L.Phone, data.phone, data.phone ? `tel:${data.phone.replace(/[^\d+]/g, '')}` : null],
    [L.Website, data.website, safeURL(withScheme(data.website || ''))],
    [L.LinkedIn, data.linkedin, safeURL(withScheme(data.linkedin || ''))],
    [L['GitHub profile'], data.github, safeURL(withScheme(data.github || ''))],
    [L.Languages, data.languages, null],
  ].filter(([, value]) => value && value.trim())

// One renderer powers the landing example, editor preview, and public page.
export default function LivePortfolioRenderer({ data, compact = false }) {
  const sections = data.sections || {}
  const projects = (data.projects || []).filter((project) => project.featured)
  const lang = contentLang(data)
  const L = portfolioLabels[lang]
  const details = detailRows(data, L)
  const initials = (data.name || '')
    .split(' ')
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
  const template = (data.template || 'Modern')
  const motion = resolveMotion(template, data.motion)
  return (
    <article
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      lang={lang}
      data-nolang=""
      translate="no"
      data-reveal-group={compact || motion !== 'Calm' ? undefined : ''}
      key={`${template}-${motion}`}
      className={`portfolio-paper ${compact ? 'miniature' : 'full-paper'} template-${template.toLowerCase()} theme-${data.color || 'violet'} motion-${motion.toLowerCase()}${motion === 'Calm' ? '' : ' pg-m'}`}
    >
      <span className="deco deco-1" aria-hidden="true" />
      <span className="deco deco-2" aria-hidden="true" />
      <span className="deco deco-3" aria-hidden="true" />
      <div className="paper-heading">
        <span className="avatar">{initials}</span>
        <div>
          <h3 dir="auto">{data.name}</h3>
          <p dir="auto">{data.title}</p>
        </div>
        {compact && (
          <span className="available">
            <i /> {L.open}
          </span>
        )}
      </div>
      {compact && data.location && <span className="paper-location">{data.location}</span>}
      <div className="paper-divider" />
      {!compact && details.length > 0 && (
        <section className="paper-details" data-testid="portfolio-details">
          <span className="paper-label">{L.details}</span>
          <dl>
            {details.map(([label, value, href]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {sections.about !== false && data.about && (
        <section className="paper-about">
          <span className="paper-label">{L.about}</span>
          <p className="whitespace-pre-line" dir="auto">
            {data.about}
          </p>
        </section>
      )}
      {sections.skills !== false && (data.skills || '').trim() && (
        <section>
          <span className="paper-label">{L.toolkit}</span>
          <div className="skill-tags">
            {(data.skills || '')
              .split(',')
              .filter((skill) => skill.trim())
              .filter((skill, i, list) => list.findIndex((v) => v.trim().toLowerCase() === skill.trim().toLowerCase()) === i)
              .map((skill, index) => (
                <span key={index}>{skill.trim()}</span>
              ))}
          </div>
        </section>
      )}
      {sections.projects !== false && projects.length > 0 && (
        <section>
          <div className="project-heading">
            <span className="paper-label">{L.work}</span>
            <Icon name="arrow" size={14} />
          </div>
          {projects.length ? (
            <div className="project-grid">
              {projects.map((project, index) => (
                <div className="mini-project" key={index}>
                  {project.visual && (
                    <div className={`project-art ${index % 2 ? 'task-art' : 'weather-art'}`}>
                      {index % 2 ? (
                        <>
                          <div className="task-sidebar" />
                          <div className="task-lines">
                            <span />
                            <span />
                            <span />
                          </div>
                          <span className="task-check">
                            <Icon name="check" size={15} />
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="sun" />
                          <span className="weather-number">{project.name}</span>
                          <span className="weather-city">{project.technology}</span>
                        </>
                      )}
                    </div>
                  )}
                  <div className="project-details">
                    <strong dir="auto">{project.name}</strong>
                    {safeURL(project.demo) && (
                      <a
                        href={safeURL(project.demo)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.name} live demo`}
                      >
                        <Icon name="external" size={13} />
                      </a>
                    )}
                  </div>
                  {project.description && <p dir="auto">{project.description}</p>}
                  {typeof project.stars === 'number' && project.stars > 0 && (
                    <span className="project-tech">★ {project.stars}</span>
                  )}
                  {project.technology && <span className="project-tech" dir="auto">{project.technology}</span>}
                </div>
              ))}
            </div>
          ) : null}
        </section>
      )}
      {!compact && sections.experience !== false && data.experience && (
        <section className="paper-about">
          <span className="paper-label">{L.experience}</span>
          <p className="whitespace-pre-line" dir="auto">{data.experience}</p>
        </section>
      )}
      {!compact && sections.education !== false && (data.education || data.university) && (
        <section className="education">
          <span className="paper-label">{L.education}</span>
          <h4 dir="auto">{data.education}</h4>
          <p dir="auto">{data.university}</p>
        </section>
      )}
      {!compact && data.email && (
        <a href={`mailto:${data.email}`} className="contact-link">
          <Icon name="mail" size={15} />
          {L.connect} · <bdi>{data.email}</bdi>
        </a>
      )}
      {compact && (
        <div className="paper-bottom">
          <span>{L.made}</span>
        </div>
      )}
    </article>
  )
}
