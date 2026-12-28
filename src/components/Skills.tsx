import { skills } from '../data/site'
import Picture from './Picture'
import { Eyebrow, Title } from './ui'

export default function Skills() {
  return (
    <section id="skills" className="container section split split--third" aria-labelledby="skills-title">
      <div className="reveal">
        <Eyebrow>{skills.label}</Eyebrow>
        <Title id="skills-title" {...skills.heading} />
      </div>
      <div>
        <ul className="skill-cards">
          {skills.cards.map((card) => (
            <li key={card.title} className="skill-card reveal">
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <Picture name={card.image} alt={card.alt} width={684} height={704} />
            </li>
          ))}
        </ul>
        <dl className="skill-lists reveal">
          {skills.lists.map((list) => (
            <div key={list.title}>
              <dt>{list.title}</dt>
              <dd>{list.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
