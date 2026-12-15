import Nav from './components/Nav'
import NeuralField from './components/NeuralField'
import Intro from './components/Intro'
import Research from './components/Research'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Stack from './components/Stack'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CommandPalette from './components/CommandPalette'

export default function App() {
  return (
    <>
      <a
        href="#research"
        className="sr-only z-[200] rounded-full bg-lilac px-4 py-2 text-sm text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to research
      </a>
      <NeuralField />
      <Nav />
      <div className="mx-auto max-w-[1200px] px-3 pt-24 sm:px-6 sm:pt-28">
        <main>
          <Intro />
          <Research />
          <Projects />
          <Experience />
          <Stack />
          <Contact />
        </main>
        <Footer />
      </div>
      <CommandPalette />
    </>
  )
}
