import { motion } from 'framer-motion'
import profileImg from '../../assets/profile.jpg';

export default function Hero() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 2.8, // Wait for preloader
      }
    }
  }

  const item = {
    hidden: { y: 30, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.33, 1, 0.68, 1] } }
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background bleeding text */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] select-none pointer-events-none z-0"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.04, scale: 1 }}
        transition={{ duration: 2, delay: 2.5, ease: 'easeOut' }}
      >
        <h1 className="text-[15vw] leading-none font-display font-black text-white whitespace-nowrap text-center">
          PORTFOLIO PORTFOLIO
        </h1>
      </motion.div>

      <motion.div
        className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <motion.span
            variants={item}
            className="font-label uppercase tracking-widest text-[#34d399] text-xs mb-6 inline-block border border-[#34d399]/30 px-3 py-1"
          >
            Selected Works 2026
          </motion.span>

          <motion.h2
            variants={item}
            className="font-display italic font-black text-7xl md:text-8xl lg:text-9xl mb-8 leading-[0.9] tracking-tight"
          >
            Abdelrahman
          </motion.h2>

          <motion.p
            variants={item}
            className="font-body font-light text-xl md:text-2xl text-gray-400 max-w-xl leading-relaxed"
          >
            frontend developer from Egypt building fast clean web experiences
          </motion.p>

          <motion.div variants={item} className="mt-12 relative flex items-center justify-center">
            {/* Floating badge */}
            <div className="absolute -top-12 -left-8 border border-[#34d399] bg-[#131318] px-4 py-2 font-label uppercase text-xs tracking-widest text-[#34d399] rotate-[-4deg] shadow-[4px_4px_0px_#34d399]/20">
              Frontend Developer
            </div>
          </motion.div>
        </div>

        {/* Right Content - Photo & Annotations */}
        <motion.div
          variants={item}
          className="lg:col-span-5 relative flex justify-center lg:justify-end mt-12 lg:mt-0"
        >
          <div className="relative w-72 h-96 bg-[#1b1b20] grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden">
            <img
              src={profileImg}
              alt="Abdelrahman — Frontend Developer"
              decoding="async"
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Annotation for location */}
          <div className="absolute bottom-12 -left-16 md:-left-24 flex items-start gap-2">
            <motion.svg
              className="w-16 h-16 sketch-arrow stroke-[#34d399] fill-none stroke-2 w-[80px]"
              viewBox="0 0 100 100"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.5, delay: 3.5, ease: 'easeInOut' }}
            >
              <path d="M10,90 Q40,40 90,10" />
              <path d="M70,10 L90,10 L80,30" />
            </motion.svg>
            <span className="font-display italic text-gray-300 text-xl tracking-wide -mt-4">
              Cairo, Egypt
            </span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}