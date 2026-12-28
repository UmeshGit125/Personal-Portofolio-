import { Fragment } from 'react'
import { education } from '../data/site'
import Picture from './Picture'
import { Eyebrow, Title } from './ui'

export default function Education() {
  return (
    <section id="education" className="container section split" aria-labelledby="education-title">
      <div className="education-art reveal">
        <Picture name="education" alt={education.imageAlt} width={1120} height={700} />
      </div>
      <div className="reveal">
        <Eyebrow>{education.label}</Eyebrow>
        <Title id="education-title" {...education.heading} />
        <ul className="rows">
          {education.rows.map((row) => (
            <li key={row.title}>
              <strong>{row.title}:</strong>{' '}
              {/* Lines break between the parts, and a dot at a break is hidden (see .part in the CSS) */}
              {row.detail.split(' · ').map((part, i) => (
                <Fragment key={part}>
                  {i > 0 && <span className="gap"> </span>}
                  <span className="part">
                    {i > 0 && <span className="dot">· </span>}
                    {part}
                  </span>
                </Fragment>
              ))}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
