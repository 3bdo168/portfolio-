import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Magnetic from '../ui/Magnetic';

const NAV_LINKS = [
  { label: 'Work',    href: '#work' },
  { label: 'About',  href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact',href: '#contact' },
];

export default function Navbar() {
  const [scrolled,       setScrolled]       = useState(false);
  const [menuOpen,       setMenuOpen]       = useState(false);
  const [activeSection,  setActiveSection]  = useState('');

  /* ── scroll / active section ─────────────────── */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = NAV_LINKS.map(l => l.href.slice(1));
      let current = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const { top } = el.getBoundingClientRect();
          if (top <= 120) current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* ── close menu on route change / scroll ─────── */
  useEffect(() => {
    if (menuOpen) document.body.style.overflow = 'hidden';
    else          document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#131318]/80 backdrop-blur-md py-4' : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">

          {/* Logo */}
          <Magnetic>
            <a
              href="#"
              onClick={handleLinkClick}
              className="font-display italic font-black text-4xl hover:text-[#34d399] transition-colors"
            >
              Abdo.
            </a>
          </Magnetic>

          {/* Desktop links */}
          <div className="hidden md:flex gap-12">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <Magnetic key={link.label}>
                  <a
                    href={link.href}
                    className={`relative text-sm tracking-wide font-light px-4 py-2 transition-colors duration-300 ${
                      isActive ? 'text-[#34d399]' : 'text-gray-300 hover:text-[#34d399]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute bottom-0 left-4 right-4 h-[1px] bg-[#34d399]"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                  </a>
                </Magnetic>
              );
            })}
          </div>

          {/* Hamburger button (mobile only) */}
          <button
            className="md:hidden flex flex-col justify-center items-center gap-[5px] w-10 h-10 z-50"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            <motion.span
              className="block w-6 h-[1.5px] bg-white origin-center"
              animate={menuOpen ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="block w-6 h-[1.5px] bg-white"
              animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="block w-6 h-[1.5px] bg-white origin-center"
              animate={menuOpen ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            />
          </button>

        </div>
      </nav>

      {/* ── Mobile fullscreen menu ───────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-[#131318] flex flex-col justify-center items-start px-10"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.83, 0, 0.17, 1] }}
          >
            {/* Accent top bar */}
            <span className="absolute top-0 left-0 w-full h-[2px] bg-[#34d399]" />

            <nav className="flex flex-col gap-2 w-full">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="font-display italic font-black text-5xl text-white hover:text-[#34d399] transition-colors duration-300 py-3 border-b border-white/5"
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.08, ease: [0.33, 1, 0.68, 1], duration: 0.5 }}
                >
                  <span className="text-[#34d399] font-label font-normal text-xs tracking-widest not-italic mr-4">
                    0{i + 1}
                  </span>
                  {link.label}
                </motion.a>
              ))}
            </nav>

            {/* Bottom social links */}
            <motion.div
              className="absolute bottom-12 left-10 flex gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
            >
              {[
                { label: 'GitHub',   href: 'https://github.com/3bdo168' },
                { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abdo-mohamed-82721934a/' },
                { label: 'WhatsApp', href: 'https://wa.me/201091873443' },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-[10px] uppercase tracking-widest text-gray-500 hover:text-[#34d399] transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}