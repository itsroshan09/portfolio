import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Education from './sections/Education'
import Achievements from './sections/Achievements'
import GitHubRepos from './sections/GitHubRepos'
import Certifications from './sections/Certifications'
import Contact from './sections/Contact'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Achievements />
        <Certifications />
        <Education />
        <GitHubRepos />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App
