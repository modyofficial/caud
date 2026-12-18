import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Hero from './components/Hero'
import Features from './components/Features'
import ProductShowcase from './components/ProductShowcase'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import CTA from './components/CTA'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import FloatingShapes from './components/FloatingShapes'
import { ThemeProvider } from './context/ThemeContext'

function App() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-white dark:bg-dark-950 overflow-x-hidden">
        <FloatingShapes />

        <Navbar scrollY={scrollY} />

        <main className="relative z-10">
          <Hero />
          <Features />
          <ProductShowcase />
          <Testimonials />
          <Pricing />
          <CTA />
        </main>

        <Footer />

        <ScrollProgress scrollY={scrollY} />
      </div>
    </ThemeProvider>
  )
}

function ScrollProgress({ scrollY }) {
  const scrollProgress = scrollY / (document.documentElement.scrollHeight - window.innerHeight)

  return (
    <motion.div
      className="fixed top-0 left-0 h-1 bg-gradient-to-r from-primary-500 via-purple-500 to-pink-500 z-50"
      style={{ width: `${scrollProgress * 100}%` }}
      animate={{ scaleX: scrollProgress }}
      transition={{ duration: 0.1, ease: 'linear' }}
      transformOrigin="left"
    />
  )
}

export default App