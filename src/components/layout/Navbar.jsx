import { useState, useEffect } from 'react';
import Magnetic from '../ui/Magnetic';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
        setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#131318]/80 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Magnetic>
          <a href="#" className="font-display italic font-black text-4xl hover:text-[#34d399] transition-colors">Abdo.</a>
        </Magnetic>
        
        <div className="hidden md:flex gap-12">
          {['Work', 'About', 'Contact'].map((item) => (
            <Magnetic key={item}>
              <a 
                href={`#${item.toLowerCase()}`} 
                className="text-sm tracking-wide font-light text-gray-300 hover:text-[#34d399] transition-colors px-4 py-2"
              >
                {item}
              </a>
            </Magnetic>
          ))}
        </div>
      </div>
    </nav>
  );
}