import { Hero } from './components/Hero'
import { Features } from './components/Features'
import { Workflow } from './components/Workflow'
import { Testimonials } from './components/Testimonials'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#06090F] text-[#F8FAFC] selection:bg-emerald-500/30 selection:text-emerald-100 font-sans">
      <Hero />
      <Features />
      <Workflow />
      <Testimonials />
      <Footer />
    </div>
  )
}
