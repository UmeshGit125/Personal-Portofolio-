import { useEffect, useRef, useState } from 'react'
import { projects, type Project } from '../data/site'
import Flow from './Flow'
import Picture from './Picture'
import { Eyebrow, Icon, Title } from './ui'

// Previous/next for a horizontally scrolling list, and whether each end is reached
function useCarousel() {
  const list = useRef<HTMLUListElement>(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  useEffect(() => {
    const el = list.current!
    const update = () => {
      setAtStart(el.scrollLeft < 8)
      setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 8)
    }
    update()
    el.addEventListener('scroll', update, { passive: true })
    const resized = new ResizeObserver(update)
    resized.observe(el)
    return () => {
      el.removeEventListener('scroll', update)
      resized.disconnect()
    }
  }, [])

  const move = (direction: 1 | -1) => {
    const el = list.current!
    const [first, second] = el.children as unknown as HTMLElement[]
    el.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft) })
  }
  return { list, atStart, atEnd, move }
}

function Card({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <li className="card reveal">
      <div className="card-cover">
        <Picture name={`projects/${project.slug}`} alt={project.coverAlt} width={1000} height={940} />
        <span className="badge">{project.badge}</span>
        <h3>
          {/* The link or button is stretched over the whole card in the CSS */}
          {project.link ? (
            <a href={project.link} target="_blank" rel="noreferrer">
              {project.title}<span className="sr-only"> on GitHub</span>
            </a>
          ) : (
            <button onClick={onOpen} aria-haspopup="dialog">
              {project.title}<span className="sr-only">, how it works</span>
            </button>
          )}
        </h3>
        <span className="card-icon"><Icon name={project.link ? 'upRight' : 'plus'} /></span>
      </div>
      <p>{project.text}</p>
      <p className="card-stack">{project.stack.join(', ')}</p>
    </li>
  )
}

export default function Projects() {
  const { list, atStart, atEnd, move } = useCarousel()
  const dialog = useRef<HTMLDialogElement>(null)
  const [shown, setShown] = useState<Project | null>(null)

  const open = (project: Project) => {
    setShown(project)
    dialog.current?.showModal()
    dialog.current?.scrollTo(0, 0)
  }
  const close = () => dialog.current?.close()

  return (
    <section id="projects" className="container section split split--third" aria-labelledby="projects-title">
      <div className="reveal">
        <Eyebrow>{projects.label}</Eyebrow>
        <Title id="projects-title" {...projects.heading} />
        <div className="carousel-buttons">
          <button className="circle" aria-label="Previous project" aria-disabled={atStart} onClick={() => move(-1)}>
            <Icon name="left" />
          </button>
          <button className="circle" aria-label="Next project" aria-disabled={atEnd} onClick={() => move(1)}>
            <Icon name="right" />
          </button>
        </div>
      </div>

      <ul ref={list} className="cards">
        {projects.items.map((project) => (
          <Card key={project.slug} project={project} onOpen={() => open(project)} />
        ))}
      </ul>

      {/* The outer element only catches clicks on the backdrop; Escape is built in */}
      <dialog ref={dialog} className="modal" aria-labelledby="modal-title" onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="modal-body">
          <button className="circle modal-close" onClick={close} aria-label="Close">
            <Icon name="close" />
          </button>
          {shown && (
            <>
              <p className="badge">{shown.badge}</p>
              <h2 id="modal-title">{shown.title}</h2>
              <p>{shown.text}</p>
              <h3>How it works</h3>
              <Flow steps={shown.flow ?? []} />
              <h3>Key highlights</h3>
              <ul className="rows">
                {shown.highlights?.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
              <p className="card-stack">{shown.stack.join(', ')}</p>
            </>
          )}
        </div>
      </dialog>
    </section>
  )
}
