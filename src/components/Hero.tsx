import { hero, person, photo } from '../data/site'
import Picture, { findImage } from './Picture'
import { Eyebrow, Icon, SocialLinks } from './ui'

function HeroArt() {
  // The photo is a cut-out in front of the swirl. A JPG added to /public has no
  // transparency, so that gets a rounded frame instead.
  const framed = /\.jpe?g$/i.test(findImage('umesh') ?? '')

  return (
    <div className={`hero-art ${framed ? 'hero-art--framed' : 'hero-art--cutout'}`}>
      <Picture name="hero-swirl" alt="" width={960} height={960} priority />
      <div className="portrait">
        <Picture name="umesh" alt={photo.alt} width={699} height={1080} priority />
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="container hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <Eyebrow>{person.name}</Eyebrow>
        <h1 id="hero-title">
          {hero.lines.map((line) => (
            <span key={line} className="line">{line} </span>
          ))}
          <span className="line">
            {/* Keep "LLMs &" together when the line has to wrap on a phone */}
            <span className="accent">{hero.accent.replace(' &', '\u00a0&')}</span>.
          </span>
        </h1>
        <p className="lead">{hero.text}</p>
        <div className="actions">
          <a href="#projects" className="button button--primary">
            See my projects <Icon name="right" />
          </a>
          <SocialLinks />
        </div>
      </div>

      <HeroArt />
    </section>
  )
}
