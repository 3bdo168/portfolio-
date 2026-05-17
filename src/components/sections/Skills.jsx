import { motion } from 'framer-motion'
import { skills } from '../../data/portfolioData'
import SkillBadge from '../ui/SkillBadge'

const categoryColors = {
    'Frontend': 'text-[#34d399]',
    'Backend & DB': 'text-purple-400',
    'Integrations': 'text-blue-400',
}

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        }
    }
}

const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.6 } }
}

export default function Skills() {
    return (
        <section id="skills" className="py-32 bg-[#131318] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                
                {/* Header */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <span className="font-label text-[10px] uppercase tracking-[0.3em] text-[#34d399] mb-4 block">
                        Capabilities
                    </span>
                    <h2 className="font-display italic font-black text-5xl md:text-6xl text-white mb-6">
                        Tech Stack
                    </h2>
                    <p className="font-body font-light text-gray-400 max-w-md leading-relaxed">
                        I specialize in building modular, high-performance applications using modern web technologies.
                    </p>
                </motion.div>

                {/* Grid */}
                <motion.div 
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {skills.map((group) => (
                        <motion.div 
                            key={group.category}
                            variants={item}
                            className="bg-white/[0.02] border border-white/5 p-8 group hover:border-[#34d399]/20 transition-colors duration-500"
                        >
                            <h3 className={`font-label text-[10px] uppercase tracking-widest mb-8 pb-4 border-b border-white/5 ${categoryColors[group.category] || 'text-gray-500'}`}>
                                {group.category}
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {group.items.map(skill => (
                                    <SkillBadge key={skill} skill={skill} />
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Animation: Floating code snippets or deco elements if needed */}
                <div className="absolute top-1/2 left-0 w-64 h-64 bg-[#34d399]/5 blur-[120px] rounded-full -translate-x-1/2"></div>
            </div>
        </section>
    )
}