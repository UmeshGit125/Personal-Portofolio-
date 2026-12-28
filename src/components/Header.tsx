import { useEffect, useRef, useState } from 'react'
import { nav, person } from '../data/site'
import { Icon, SocialLinks } from './ui'

// The id of the section currently crossing the middle of the screen
function useCurrentSection() {
  const [current, setCurrent] = useState('')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -55% 0px' },
    )
    document.querySelectorAll('main > section[id]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return current
}

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a href="#top" className="brand" onClick={onClick}>
      <span className="monogram" aria-hidden="true">U<span className="accent">S</span></span>
      {person.name}
    </a>
  )
}

export default function Header() {
  const current = useCurrentSection()
  const menu = useRef<HTMLDialogElement>(null)
  const close = () => menu.current?.close()

  // A window widened past the menu's breakpoint would otherwise stay covered by it
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1000px)')
    wide.addEventListener('change', close)
    return () => wide.removeEventListener('change', close)
  }, [])

  return (
    <header className="header">
      <div className="container header-row">
        <Brand />
        <nav className="header-nav" aria-label="Main">
          {nav.map((item) => (
            <a key={item.id} href={`#${item.id}`} aria-current={current === item.id ? 'true' : undefined}>
              {item.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="button button--outline header-cta">
          Get in touch <Icon name="right" />
        </a>
        <button className="circle menu-open" onClick={() => menu.current?.showModal()} aria-label="Open menu" aria-haspopup="dialog">
          <Icon name="menu" size={22} />
        </button>
      </div>

      <dialog ref={menu} className="menu" aria-label="Menu">
        <div className="container header-row">
          <Brand onClick={close} />
          <button className="circle" onClick={close} aria-label="Close menu">
            <Icon name="close" size={22} />
          </button>
        </div>
        <nav className="container menu-nav" aria-label="Main">
          {nav.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={close}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="container menu-foot">
          <a href="#contact" className="button button--primary" onClick={close}>
            Get in touch <Icon name="right" />
          </a>
          <SocialLinks />
        </div>
      </dialog>
    </header>
  )
}
