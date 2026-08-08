import { useEffect, useState } from 'react'
import { AppProvider } from './context'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Workflow from './components/Workflow'
import Dashboard from './components/Dashboard'
import ROI from './components/ROI'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import Stats from './components/Stats'
import CTA from './components/CTA'
import Footer from './components/Footer'


function ScrollProgress() {
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100
      setWidth(pct)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return <div id="scroll-progress" style={{ width: `${width}%` }} />
}

export default function App() {
  return (
    <AppProvider>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Workflow />
        <Dashboard />
        <ROI />
        <Pricing />
        <Testimonials />
        <Stats />
        <CTA />
      </main>
      <Footer />
    </AppProvider>
  )
}
