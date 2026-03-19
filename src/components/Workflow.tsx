import { motion } from 'framer-motion'

const steps = [
  {
    num: '1',
    title: 'Install Extension',
    desc: 'Add TabFlow to Chrome from the Web Store instantly.'
  },
  {
    num: '2',
    title: 'Open New Tab',
    desc: 'Your regular new tab becomes a serene productivity hub.'
  },
  {
    num: '3',
    title: 'Organize Links',
    desc: 'Create visual boards and drop links exactly where you need.'
  },
  {
    num: '4',
    title: 'Zero Distractions',
    desc: 'Bask in a beautiful ad-free daily Unsplash wallpaper.'
  }
]

export function Workflow() {
  return (
    <section id="workflow" className="py-24 px-4 bg-sapphire-900/10 border-t border-white/5 relative z-10">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-sm font-bold tracking-widest text-emerald-400 uppercase mb-4">Workflow</h2>
        <h3 className="text-3xl md:text-4xl font-bold text-white mb-20">
          Get Started in Seconds
        </h3>

        <div className="flex flex-col md:flex-row items-start justify-between relative gap-8 md:gap-0">
          {/* Connecting line (desktop only) */}
          <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-[2px] bg-white/10" />
          
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative flex flex-col items-center flex-1 z-10"
            >
              <div className="w-14 h-14 rounded-full bg-sapphire-950 border-2 border-emerald-500 flex items-center justify-center text-emerald-400 font-bold text-lg mb-6 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                {step.num}
              </div>
              <h4 className="text-lg font-bold text-white mb-2">{step.title}</h4>
              <p className="text-sm text-white/50 px-4">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
