import { motion } from 'framer-motion'

export default function Preloader() {
  return (
    <motion.div
      className="fixed inset-0 z-[10000] bg-[#131318] flex items-center justify-center overflow-hidden"
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 1, ease: [0.83, 0, 0.17, 1] }}
    >
      <div className="relative overflow-hidden">
        <motion.h1 
          className="font-display italic font-black text-6xl md:text-8xl text-white"
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.33, 1, 0.68, 1] }}
        >
          Abdo.
        </motion.h1>
        <motion.div 
          className="absolute bottom-0 left-0 w-full h-[2px] bg-[#34d399]"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.5, ease: 'easeInOut' }}
        />
      </div>
      
      {/* Cinematic noise/grain effect */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] z-[1]">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <filter id="noiseFilter">
            <feTurbulence 
              type="fractalNoise" 
              baseFrequency="0.65" 
              numOctaves="3" 
              stitchTiles="stitch" 
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>
    </motion.div>
  )
}
