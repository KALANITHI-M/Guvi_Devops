import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Features from './components/Features'
import TechStack from './components/TechStack'
import Roadmap from './components/Roadmap'
import Collaboration from './components/Collaboration'
import Footer from './components/Footer'

function App() {
  return (
    <div className="bg-slate-950 text-slate-50">
      <Navbar />
      <main className="pt-20">
        <Hero />
        <About />
        <Features />
        <TechStack />
        <Roadmap />
        <Collaboration />
      </main>
      <Footer />
    </div>
  )
}

export default App
