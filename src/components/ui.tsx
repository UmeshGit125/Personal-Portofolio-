import type { ReactNode } from 'react'
import { links } from '../data/site'

// Drawn at 24×24. The spark and brand marks are filled, everything else is a line icon.
const icons = {
  right: 'M4 12h15.5M13 5.5l6.5 6.5-6.5 6.5',
  left: 'M20 12H4.5M11 5.5 4.5 12l6.5 6.5',
  upRight: 'M6.5 17.5l11-11M8.5 6.5h9v9',
  plus: 'M12 5v14M5 12h14',
  close: 'M6 6l12 12M18 6 6 18',
  menu: 'M3.5 8h17M3.5 16h17',
  spark: 'M12 2c.9 5.7 4.3 9.1 10 10-5.7.9-9.1 4.3-10 10-.9-5.7-4.3-9.1-10-10 5.7-.9 9.1-4.3 10-10Z',
  linkedin:
    'M6.94 8.98H3.62V20h3.32V8.98ZM5.28 3.5a1.93 1.93 0 1 0 0 3.86 1.93 1.93 0 0 0 0-3.86ZM20.5 13.33c0-3.02-1.61-4.6-3.98-4.6-1.65 0-2.4.92-2.82 1.57V8.98h-3.32V20h3.32v-5.83c0-1.27.51-2.2 1.66-2.2 1.02 0 1.5.8 1.5 2.13V20h3.64v-6.67Z',
  github:
    'M12 2.5a9.5 9.5 0 0 0-3 18.51c.47.09.65-.2.65-.46v-1.6c-2.65.58-3.2-1.28-3.2-1.28-.43-1.1-1.06-1.4-1.06-1.4-.86-.59.07-.58.07-.58.95.07 1.45.98 1.45.98.85 1.45 2.22 1.03 2.76.79.09-.61.33-1.03.6-1.27-2.11-.24-4.33-1.06-4.33-4.7 0-1.03.37-1.88.98-2.55-.1-.24-.43-1.2.09-2.51 0 0 .8-.26 2.61.97a9.1 9.1 0 0 1 4.76 0c1.81-1.23 2.61-.97 2.61-.97.52 1.31.19 2.27.1 2.51.6.67.97 1.52.97 2.55 0 3.65-2.22 4.45-4.34 4.69.34.29.65.87.65 1.76v2.61c0 .25.17.55.65.46A9.5 9.5 0 0 0 12 2.5Z',
}
export type IconName = keyof typeof icons

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const filled = name === 'linkedin' || name === 'github' || name === 'spark'
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill={filled ? 'currentColor' : 'none'} stroke={filled ? 'none' : 'currentColor'}>
      <path d={icons[name]} />
    </svg>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>
}

/** Section heading: last words in orange, full stop in the text colour */
export function Title({ id, text, accent }: { id: string; text: string; accent: string }) {
  return (
    <h2 id={id} className="title">
      {text} <span className="accent">{accent}</span>.
    </h2>
  )
}

/** Circle icon with its label beside it */
export function SocialLinks() {
  return (
    <div className="socials">
      <a className="icon-link" href={links.linkedin} target="_blank" rel="noreferrer">
        <span className="circle"><Icon name="linkedin" size={18} /></span>
        LinkedIn
      </a>
      <a className="icon-link" href={links.github} target="_blank" rel="noreferrer">
        <span className="circle"><Icon name="github" size={18} /></span>
        GitHub
      </a>
    </div>
  )
}
