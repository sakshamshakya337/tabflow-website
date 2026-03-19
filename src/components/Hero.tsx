import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { Download, ChevronRight, LayoutTemplate } from 'lucide-react'

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gsap-fade-up', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.2
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-32 px-4 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-900/40 rounded-full blur-[120px] pointer-events-none" />

      {/* Nav Placeholder */}
      <nav className="absolute top-0 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between z-50">
        <div className="flex items-center gap-2 text-xl font-bold tracking-tight text-white">
          <LayoutTemplate className="text-emerald-400" />
          <span>TabFlow</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/50">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#workflow" className="hover:text-white transition-colors">Workflow</a>
          <a href="#reviews" className="hover:text-white transition-colors">Reviews</a>
        </div>
        <a href="https://drive.google.com/file/d/1UDPrzr2B0kZZbSRvVAV6D5xToZp_4gRn/view?usp=sharing" className="bg-emerald-500 hover:bg-emerald-400 text-sapphire-950 px-5 py-2.5 rounded-full font-semibold text-sm transition-all flex items-center gap-2">
          <Download size={16} />
          Add to Chrome
        </a>
      </nav>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center mt-12">
        <div className="gsap-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-sm font-medium mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Next-Gen Productivity Extension
        </div>
        
        <h1 className="gsap-fade-up text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-8 text-white">
          Your browser's new tab, <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-300">beautifully mastered.</span>
        </h1>
        
        <p className="gsap-fade-up text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed">
          TabFlow transforms your chaotic browser into a serene workspace with drag-and-drop visual boards, daily stunning Unsplash backgrounds, and absolutely zero ads.
        </p>

        <div className="gsap-fade-up flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#download-extension-link" className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-sapphire-950 px-8 py-4 rounded-full font-bold text-lg transition-transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 shadow-[0_0_40px_-10px_rgba(16,185,129,0.5)]">
            <Download size={20} />
            Add to Chrome — It's Free
          </a>
          <a href="#features" className="w-full sm:w-auto px-8 py-4 rounded-full font-semibold text-lg text-white/80 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all flex items-center justify-center gap-2">
            See how it works
            <ChevronRight size={20} />
          </a>
        </div>
        
        <div className="gsap-fade-up mt-14 text-sm text-white/40 flex items-center justify-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            100% Local-first
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            No Tracking
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Zero Ads
          </div>
        </div>
      </div>
    </div>
  )
}
