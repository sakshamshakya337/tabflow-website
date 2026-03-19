import { motion } from 'framer-motion'
import { Layers, Image as ImageIcon, Shield, Zap } from 'lucide-react'
import { cn } from '../utils/cn'

const features = [
  {
    title: 'Visual Boards',
    description: 'Organize your bookmarks into beautiful drop-and-drag visual canvases arranged exactly how you want.',
    icon: Layers,
    className: 'md:col-span-2 md:row-span-2'
  },
  {
    title: 'Daily Wallpapers',
    description: 'Fresh curated space and nature backgrounds pulled securely from Unsplash every 24 hours.',
    icon: ImageIcon,
    className: 'md:col-span-1 md:row-span-1'
  },
  {
    title: 'Instant Context',
    description: 'Save pages with the exact flow. The fastest way to bookmark without cluttering folders.',
    icon: Zap,
    className: 'md:col-span-1 md:row-span-1'
  },
  {
    title: 'Absolute Privacy',
    description: 'No ads. No trackers. All your data stays 100% local on your browser.',
    icon: Shield,
    className: 'md:col-span-2 md:row-span-1'
  }
]

export function Features() {
  return (
    <section id="features" className="py-32 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold tracking-widest text-emerald-400 uppercase mb-4">Features</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Everything you need, <br className="hidden md:block"/>
            <span className="text-white/50">nothing you don't.</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[200px] gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={cn(
                "glass-panel p-8 flex flex-col group relative overflow-hidden transition-colors hover:bg-sapphire-800/60",
                feature.className
              )}
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-6 text-emerald-400 group-hover:scale-110 group-hover:bg-emerald-500/20 transition-all">
                <feature.icon size={24} />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">{feature.title}</h4>
              <p className="text-white/50 leading-relaxed text-sm max-w-sm">
                {feature.description}
              </p>
              
              {/* Subtle hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
