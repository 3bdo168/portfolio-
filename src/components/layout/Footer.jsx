import { personalInfo } from '../../data/portfolioData'
import Magnetic from '../ui/Magnetic'

export default function Footer() {
  return (
    <footer className="w-full py-12 border-t border-white/5 relative z-10 bg-[#131318]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="font-label uppercase tracking-widest text-[10px] text-gray-500">
          © {new Date().getFullYear()} {personalInfo.name} — All Rights Reserved.
        </p>
        
        <div className="flex gap-12">
          <Magnetic>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="font-label uppercase tracking-widest text-[10px] text-gray-400 hover:text-white transition-colors duration-300">GitHub</a>
          </Magnetic>
          <Magnetic>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="font-label uppercase tracking-widest text-[10px] text-gray-400 hover:text-white transition-colors duration-300">LinkedIn</a>
          </Magnetic>
          <Magnetic>
            <a href={personalInfo.whatsapp} target="_blank" rel="noopener noreferrer" className="font-label uppercase tracking-widest text-[10px] text-gray-400 hover:text-white transition-colors duration-300">WhatsApp</a>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}