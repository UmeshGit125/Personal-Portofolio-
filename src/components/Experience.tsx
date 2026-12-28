import { experience } from '../data/site'
import { Eyebrow, Title } from './ui'

export default function Experience() {
  return (
    <section id="experience" className="container section split split--wide-right" aria-labelledby="experience-title">
      <div className="reveal">
        <Eyebrow>{experience.label}</Eyebrow>
        <Title id="experience-title" {...experience.heading} />
        <p className="small">
          {experience.period} · {experience.place}
        </p>
      </div>
      <ul className="rows reveal">
        {experience.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </section>
  )
}
