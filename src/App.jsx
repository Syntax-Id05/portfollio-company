import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ThemeControls from './components/ThemeControls'
import Particles from './utils/Particles'
import { initTheme, initAnimations } from './utils/theme'

function App() {
  useEffect(() => {
    // Initialize theme and animations
    initTheme();
    initAnimations();
    
    // Load saved theme immediately
    const savedTheme = localStorage.getItem('theme') || 'default';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    console.log('App mounted, theme:', savedTheme);
  }, []);

  return (
    <div className="App">
      <Particles />
      <Header />
      <ThemeControls />
      <Hero />
      <Services />
      <About />
      <Portfolio />
      <Contact />
      <Footer />
    </div>
  )
}

export default App