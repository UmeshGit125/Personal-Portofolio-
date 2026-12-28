import { links, person } from '../data/site'

export default function Footer() {
  return (
    <footer className="container footer">
      <p>© {new Date().getFullYear()} {person.name}</p>
      <nav aria-label="Footer">
        <a href={`mailto:${links.email}`}>Email</a>
        <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={links.resume} download>Resume</a>
      </nav>
    </footer>
  )
}
