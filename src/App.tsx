import { useEffect } from 'react'
import About from './components/About'
import ChatWidget from './components/ChatWidget'
import Contact from './components/Contact'
import Education from './components/Education'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'

// Everything is visible by default. An element gets a short fade-up just as it reaches
// the bottom of the screen; if it is already well in view it is left alone, so fast
// scrolling, no JavaScript or an old browser never shows a blank area.
function useFadeUp() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target, boundingClientRect } of entries) {
          if (!isIntersecting) continue
          observer.unobserve(target)
          if (boundingClientRect.top > window.innerHeight * 0.85) target.classList.add('fade-up')
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px 80px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

export default function App() {
  useFadeUp()

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
    </>
  )
}
