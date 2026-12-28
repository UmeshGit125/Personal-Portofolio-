import { about } from '../data/site'
import Picture from './Picture'
import { Eyebrow, Title } from './ui'

export default function About() {
  return (
    <section id="about" className="container section split" aria-labelledby="about-title">
      <div className="image-card reveal">
        <Picture name="about" alt={about.imageAlt} width={1024} height={1229} />
      </div>
      <div className="reveal">
        <Eyebrow>{about.label}</Eyebrow>
        <Title id="about-title" {...about.heading} />
        <p>{about.text}</p>
        <dl className="stats">
          {about.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
