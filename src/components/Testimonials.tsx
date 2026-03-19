import { motion } from 'framer-motion'

const reviews = [
  { text: "Finally, a new tab that feels utterly serene. Drag-and-dropping my links is exactly the minimalist workflow I needed.", author: "Sarah J.", role: "Designer" },
  { text: "Having Unsplash auto-refresh a gorgeous space background daily is incredible. TabFlow completely transformed my browser.", author: "Kevin T.", role: "Developer" },
  { text: "The fact that it has zero ads and doesn't ask for cloud sync data makes it my absolute favorite productivity tool.", author: "Kali R.", role: "Researcher" }
]

export function Testimonials() {
  return (
    <section id="reviews" className="py-24 px-4 bg-[#06090F] relative z-10">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-emerald-400 uppercase mb-4">Testimonials</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Loved by Productivity Enthusiasts</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
             <motion.div key={i} initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{delay: i*0.1}} className="glass-panel p-8 flex flex-col items-center text-center">
               <p className="text-white/60 text-sm italic mb-8 flex-1">"{r.text}"</p>
               <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold mb-3">{r.author[0]}</div>
               <h5 className="text-white font-bold text-sm">{r.author}</h5>
               <span className="text-emerald-500/60 text-xs">{r.role}</span>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
