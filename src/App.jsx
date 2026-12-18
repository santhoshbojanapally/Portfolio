import { IconContext } from 'react-icons'
import NavBar from './Components/NavBar'
import Home from './Components/Home'
import Projects from './Components/Projects'
import Experience from './Components/Experience'
import About from './Components/About'
import Contactme from './Components/Contactme'
import Footer from './Components/Footer'
import './App.css'

export default function App() {
  return (
    <IconContext.Provider value={{ attr: { 'aria-hidden': true }, size: '1.25em' }}>
      <a className="skip" href="#Home">
        Skip to content
      </a>
      <NavBar />
      <main>
        <Home />
        <Projects />
        <Experience />
        <About />
        <Contactme />
      </main>
      <Footer />
    </IconContext.Provider>
  )
}
