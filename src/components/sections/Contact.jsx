import { motion } from 'framer-motion'
import { personalInfo } from '../../data/portfolioData'
import Magnetic from '../ui/Magnetic'

export default function Contact() {
  const scrollReveal = {
    hidden: { y: 50, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 1, ease: [0.33, 1, 0.68, 1] } }
  }

  return (
    <section id="contact" className="relative py-32 md:py-48 flex items-center justify-center overflow-hidden border-t border-white/5 bg-[#131318]">
      {/* Background Text */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] select-none pointer-events-none z-0"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 0.05, scale: 1 }}
        transition={{ duration: 2, ease: 'easeOut' }}
        viewport={{ once: true }}
      >
        <h1 className="text-[18vw] leading-none font-display font-black text-white whitespace-nowrap text-center uppercase">
            Let's Talk
        </h1>
      </motion.div>

      <motion.div 
        className="max-w-3xl mx-auto px-6 relative z-10 text-center"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-100px' }}
        variants={scrollReveal}
      >
        <h2 className="font-display italic font-black text-4xl md:text-6xl text-white mb-6 leading-tight">
          Currently accepting freelance opportunities
        </h2>
        
        <p className="font-body font-light text-gray-400 mb-12 text-xl max-w-xl mx-auto">
          Need a frontend developer who obsesses over details and performance? Let's build something intentional.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-12">
          <Magnetic>
            <motion.a 
                href={`mailto:${personalInfo.email}`} 
                className="bg-white text-[#131318] px-10 py-5 font-label uppercase text-sm font-bold tracking-[0.2em] hover:bg-[#34d399] transition-colors duration-300 shadow-2xl shadow-white/5"
                whileTap={{ scale: 0.95 }}
            >
                Drop a Line
            </motion.a>
          </Magnetic>
          
          <Magnetic>
            <motion.a 
                href={personalInfo.whatsapp} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="font-label uppercase text-sm font-bold tracking-[0.2em] text-[#34d399] hover:text-white transition-colors py-4 flex items-center gap-2 group"
            >
                WhatsApp 
                <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
            </motion.a>
          </Magnetic>
        </div>
      </motion.div>
    </section>
  );
}