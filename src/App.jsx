import { useEffect, useState } from 'react'

import Menu from './components/Menu'
import Nav from './components/Nav'
import Header from './components/Header'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [menuState, setMenuState] = useState(false)

  const toggleMenu = () => {
    setMenuState(prev =>
      !prev ? 'active' : prev === 'deactive' ? 'active' : 'deactive'
    )
  }

  useEffect(() => {
    const navbar = document.querySelector('#navbar')
    const header = document.querySelector('#welcome-section')
    const forest = document.querySelector('.forest')
    const silhouette = document.querySelector('.silhouette')
    let forestInitPos = -300

    const onScroll = () => {
      const scrollPos = document.documentElement.scrollTop || document.body.scrollTop

      if (scrollPos <= window.innerHeight) {
        silhouette.style.bottom = `${parseInt(scrollPos / 6)}px`
        forest.style.bottom = `${parseInt(forestInitPos + scrollPos / 6)}px`
      }

      if (scrollPos - 100 <= window.innerHeight)
        header.style.visibility = header.style.visibility === 'hidden' && 'visible'
      else header.style.visibility = 'hidden'

      if (scrollPos + 100 >= window.innerHeight)
        navbar.classList.add('bg-active')
      else navbar.classList.remove('bg-active')
    }

    window.addEventListener('scroll', onScroll)

    // smooth scrolling
    const links = document.querySelectorAll('a[href^="#"]')
    links.forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault()
        document.querySelector(link.getAttribute('href')).scrollIntoView({
          behavior: 'smooth',
        })
      })
    })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <Menu toggleMenu={toggleMenu} showMenu={menuState} />
      <Nav toggleMenu={toggleMenu} showMenu={menuState} />
      <Header />
      <About />
      {/* <Projects /> */}
      <Contact />
      <Footer />
    </>
  )
}
