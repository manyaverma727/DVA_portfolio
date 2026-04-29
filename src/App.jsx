import { useState } from 'react'
import './App.css'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Education } from './components/Education'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'
import { FadeIn } from './components/FadeIn'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <FadeIn>
          <Hero />
        </FadeIn>
        
        <FadeIn>
          <About />
        </FadeIn>

        <FadeIn>
          <Education />
        </FadeIn>

        <FadeIn>
          <Projects />
        </FadeIn>

        <FadeIn>
          <Contact />
        </FadeIn>
      </main>

      <footer>
        <p>Designed & Built by Manya</p>
      </footer>
    </>
  )
}

export default App
