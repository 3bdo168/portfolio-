import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import santafeImg from '../../assets/Santafe.jpg';
import athrImg from '../../assets/Athr.jpg';
import skintopiaImg from '../../assets/Skintopia.jpg';

/* ─── Reusable card wrapper ──────────────────────────────────────────
   On mobile: once=false → animates IN when entering, reverses when leaving
   On desktop: once=true  → animates once, stays visible (standard behavior)
──────────────────────────────────────────────────────────────────── */
function RevealCard({ children, className, delay = 0, direction = 'up' }) {
  const ref = useRef(null)

  // isMobile check (SSR-safe: defaults to false)
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

  const variants = {
    hidden: {
      y: direction === 'up' ? 60 : -30,
      opacity: 0,
      scale: 0.97,
    },
    show: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.7,
        delay,
        ease: [0.33, 1, 0.68, 1],
      },
    },
    // Reversed exit — slides back DOWN slightly and fades
    exit: {
      y: direction === 'up' ? 40 : -20,
      opacity: 0,
      scale: 0.98,
      transition: {
        duration: 0.45,
        ease: [0.55, 0, 1, 0.45],
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      // On mobile: once=false → plays both ways (in + reversed exit)
      // On desktop: once=true → plays once and stays
      viewport={{
        once: !isMobile,
        margin: '-80px',
        amount: 0.15,
      }}
    >
      {children}
    </motion.div>
  )
}

export default function Projects() {
  const scrollReveal = {
    hidden: { y: 50, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 1, ease: [0.33, 1, 0.68, 1] } }
  }

  return (
    <section id="work" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header — always once:true */}
        <motion.div
          className="flex justify-between items-end mb-24 relative"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={scrollReveal}
        >
          <div>
            <h2 className="font-display italic font-black text-5xl md:text-6xl text-white">
              Recent Artifacts
            </h2>
            <div className="absolute -left-6 top-1/2 w-4 h-[1px] bg-[#34d399]"></div>
          </div>
          <div className="font-label text-sm tracking-widest text-[#34d399]">
            001 // 003
          </div>
        </motion.div>

        <div className="flex flex-col gap-32">

          {/* ── Project 01 - SANTAFE ─────────────────── */}
          <RevealCard className="relative w-full md:w-2/3 group" delay={0}>
            <div className="bg-[#1b1b20] p-8 md:p-12 border border-white/5 relative z-10 transition-transform duration-500 hover:-translate-y-2">
              <div className="flex flex-wrap gap-3 mb-8">
                {['React', 'Firebase', 'Tailwind', 'Paymob'].map(tag => (
                  <span key={tag} className="font-label text-[10px] uppercase tracking-widest border border-white/10 px-2 py-1 text-gray-400">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="relative inline-block mb-4">
                <h3 className="font-display font-black text-4xl md:text-5xl text-white uppercase tracking-tighter">
                  Santafe
                </h3>
                {/* Sketch circle SVG */}
                <motion.svg
                  className="absolute -inset-4 w-[120%] h-[150%] pointer-events-none stroke-[#34d399] stroke-2 fill-none sketch-arrow"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  <path d="M 50,5 C 80,10 95,40 90,80 C 85,95 30,95 10,70 C -5,40 20,5 50,5 Z" />
                </motion.svg>
              </div>

              <p className="font-body font-light text-gray-400 max-w-sm mb-12">
                Multi-branch restaurant management system with robust POS and analytics.
              </p>

              <a href="https://santafe-restaurant.vercel.app/branches" target="_blank" rel="noopener noreferrer" className="group/btn flex items-center gap-4 font-label uppercase text-xs tracking-widest text-white w-fit">
                View Case Study
                <span className="w-12 h-[1px] bg-white group-hover/btn:w-24 group-hover/btn:bg-[#34d399] transition-all duration-300"></span>
              </a>
            </div>

            {/* Floating Santafe image */}
            <motion.div
              className="absolute -right-4 -bottom-16 md:-right-32 md:top-1/2 md:-translate-y-1/2 w-64 md:w-[450px] h-96 md:h-[550px] border border-white/10 z-20 grayscale group-hover:grayscale-0 transition-all duration-700 shadow-2xl overflow-hidden rotate-[2deg] group-hover:rotate-0 transition-transform duration-500"
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <img
                src={santafeImg}
                alt="Santafe — Restaurant Management System"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover shadow-2xl"
              />
            </motion.div>
          </RevealCard>

          {/* ── Project 02 - Athr Agency ─────────────── */}
          <RevealCard className="relative w-full md:w-1/2 self-end group" delay={0.05}>
            {/* Rotated text annotation */}
            <div className="absolute -left-12 top-1/2 -translate-y-1/2 -rotate-90 origin-center text-[#34d399] font-display italic text-sm md:text-lg whitespace-nowrap opacity-70">
              Agency website ~
            </div>

            <div className="bg-[#1b1b20] border border-white/5 transition-transform duration-500 hover:-translate-y-2 overflow-hidden">
              {/* Athr image at top */}
              <div className="w-full h-52 grayscale group-hover:grayscale-0 transition-all duration-700 overflow-hidden">
                <img
                  src={athrImg}
                  alt="Athr Agency — Digital Marketing"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-8 md:p-12">
                <div className="flex flex-wrap gap-3 mb-8">
                  {['React', 'Vite', 'Tailwind v4', 'Firebase'].map(tag => (
                    <span key={tag} className="font-label text-[10px] uppercase tracking-widest border border-white/10 px-2 py-1 text-gray-400">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="font-display font-black text-3xl md:text-4xl text-white uppercase tracking-tighter mb-4">
                  Athr Agency
                </h3>

                <p className="font-body font-light text-gray-400 mb-12">
                  Digital marketing agency website with fully automated ad-management system.
                </p>

                <a href="https://athr-agency.vercel.app/" target="_blank" rel="noopener noreferrer" className="group/btn flex items-center gap-4 font-label uppercase text-xs tracking-widest text-white w-fit">
                  View Case Study
                  <span className="w-12 h-[1px] bg-white group-hover/btn:w-24 group-hover/btn:bg-[#34d399] transition-all duration-300"></span>
                </a>
              </div>
            </div>
          </RevealCard>

          {/* ── Project 03 - SKINTOPIA ───────────────── */}
          <RevealCard className="relative w-full group mt-16" delay={0.05}>
            {/* Annotation */}
            <div className="absolute -top-16 right-0 md:right-32 flex items-end gap-2">
              <span className="font-display italic text-gray-400 text-lg mb-4">
                Grid broken here
              </span>
              <motion.svg
                className="w-12 h-16 sketch-arrow stroke-[#34d399] fill-none stroke-2 w-[50px]"
                viewBox="0 0 50 100"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 0.5 }}
                viewport={{ once: true }}
              >
                <path d="M10,10 Q40,50 10,90" />
                <path d="M10,90 L25,80 L5,70" />
              </motion.svg>
            </div>

            <div className="bg-[#1b1b20] flex flex-col md:flex-row border border-white/5 transition-transform duration-500 hover:-translate-y-2">
              <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center border-b md:border-b-0 md:border-r border-white/5">
                <div className="flex flex-wrap gap-3 mb-8">
                  {['React', 'Firebase', 'Cloudinary'].map(tag => (
                    <span key={tag} className="font-label text-[10px] uppercase tracking-widest border border-white/10 px-2 py-1 text-gray-400">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="font-display italic font-black text-4xl md:text-6xl text-white tracking-tighter mb-6">
                  Skintopia
                </h3>

                <p className="font-body font-light text-gray-400 mb-12 text-lg">
                  Premium skincare e-commerce platform focusing on performance and elegant aesthetic.
                </p>

                <a href="https://skintopia01.netlify.app/" target="_blank" rel="noopener noreferrer" className="group/btn flex items-center gap-4 font-label uppercase text-xs tracking-widest text-white w-fit mt-auto">
                  View Case Study
                  <span className="w-12 h-[1px] bg-white group-hover/btn:w-24 group-hover/btn:bg-[#34d399] transition-all duration-300"></span>
                </a>
              </div>

              {/* Skintopia image — right half */}
              <div className="w-full md:w-1/2 h-64 md:h-auto grayscale group-hover:grayscale-0 transition-all duration-700 relative overflow-hidden">
                <img
                  src={skintopiaImg}
                  alt="Skintopia — Skincare E-Commerce"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                {/* Faint accent overlay block */}
                <div className="absolute top-0 right-0 w-32 h-full bg-[#34d399]/5"></div>
              </div>
            </div>
          </RevealCard>

        </div>
      </div>
    </section>
  );
}