import { personalInfo } from '../../data/portfolioData'
import { motion } from 'framer-motion'

const stack = [
    { label: 'React & Ecosystem', detail: 'Hooks, Context, Router, Vite' },
    { label: 'Firebase & Backend', detail: 'Firestore, Auth, Storage, Rules' },
    { label: 'UI & Animation', detail: 'Framer Motion, CSS, Tailwind' },
    { label: 'Payments & Integrations', detail: 'Paymob, Vodafone Cash, Cloudinary' },
    { label: 'Design Systems', detail: 'Figma, Component Architecture' },
]

const achievements = [
    { num: '3+', label: 'Real Products\nDelivered' },
    { num: '1yr+', label: 'Production\nExperience' },
    { num: '100%', label: 'Client\nSatisfaction' },
]

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
}

const itemVariants = {
    hidden: { opacity: 0, x: -24 },
    visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 80, damping: 18 } },
}

export default function About() {
    return (
        <section
            id="about"
            className="py-32 md:py-48 px-6 relative overflow-hidden bg-[#131318]"
        >
            {/* Giant faint background number */}
            <motion.span
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                className="absolute right-[-2rem] top-1/2 -translate-y-[60%] font-display font-black text-[clamp(12rem,30vw,26rem)] leading-none text-white/5 select-none pointer-events-none tracking-tighter"
            >
                02
            </motion.span>

            <div className="max-w-7xl mx-auto relative z-10">

                {/* Top label */}
                <motion.div
                    initial={{ opacity: 0, filter: 'blur(4px)' }}
                    whileInView={{ opacity: 1, filter: 'blur(0px)' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="flex items-center gap-4 mb-20"
                >
                    <span className="font-label text-[10px] uppercase tracking-[0.3em] text-gray-500">
                        About
                    </span>
                    <span className="flex-1 h-[1px] bg-white/5" />
                    <span className="font-label text-[10px] uppercase tracking-[0.3em] text-gray-500">
                        002
                    </span>
                </motion.div>

                {/* Main grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

                    {/* LEFT — Bio */}
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ type: 'spring', stiffness: 70, damping: 15 }}
                            className="font-display italic font-black text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-[1.1] mb-12 text-white"
                        >
                            Crafting interfaces that feel <em className="text-gray-500 not-italic">alive</em> and <em className="text-gray-500 not-italic">intentional.</em>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 0.9 }}
                            className="font-body font-light text-lg text-gray-400 leading-relaxed mb-6 max-w-lg"
                        >
                            {personalInfo.description}
                        </motion.p>

                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.35, duration: 0.9 }}
                            className="font-body font-light text-lg text-gray-500 leading-relaxed mb-12 max-w-lg"
                        >
                            I believe the best code is invisible — the user never thinks about the implementation, 
                            they just feel the result. That's what I aim to build every single time.
                        </motion.p>

                        {/* Achievements */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4, duration: 0.7 }}
                            className="flex flex-wrap gap-10 mb-12 pt-12 border-t border-white/5"
                        >
                            {achievements.map((a) => (
                                <div key={a.label}>
                                    <div className="font-display font-black text-4xl md:text-5xl tracking-tighter text-white leading-none mb-2">
                                        {a.num}
                                    </div>
                                    <div className="font-label text-[10px] uppercase tracking-widest text-gray-500 leading-tight whitespace-pre-line">
                                        {a.label}
                                    </div>
                                </div>
                            ))}
                        </motion.div>

                        {/* CTA */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                            className="flex flex-wrap gap-6 items-center"
                        >
                            <motion.a
                                href={personalInfo.cvUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                className="font-label text-xs font-bold uppercase tracking-widest text-black bg-white px-8 py-4 inline-block hover:bg-[#34d399] transition-colors duration-300 shadow-xl shadow-white/5"
                            >
                                View CV
                            </motion.a>

                            <motion.a
                                href={personalInfo.linkedin}
                                target="_blank"
                                rel="noreferrer"
                                whileHover={{ x: 4 }}
                                className="font-label text-xs uppercase tracking-widest text-gray-500 flex items-center gap-2 hover:text-white transition-colors duration-300"
                            >
                                LinkedIn <span className="text-[#34d399]">→</span>
                            </motion.a>
                        </motion.div>
                    </div>

                    {/* RIGHT — Stack */}
                    <div className="lg:pt-4">
                        {/* Small italic label */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="font-display italic text-sm text-gray-500 mb-10 opacity-70"
                        >
                            — tools & technologies I work with
                        </motion.p>

                        {/* Stack list */}
                        <motion.ul
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-80px' }}
                            className="list-none space-y-0"
                        >
                            {stack.map((item, i) => (
                                <motion.li
                                    key={item.label}
                                    variants={itemVariants}
                                    className="border-b border-white/5"
                                >
                                    <motion.div
                                        whileHover={{ x: 8, backgroundColor: 'rgba(255,255,255,0.02)' }}
                                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                                        className="flex justify-between items-center py-6 px-2 cursor-default"
                                    >
                                        <div className="flex items-center gap-6">
                                            <span className="font-label text-[10px] text-gray-600 tracking-widest min-w-[1.5rem]">
                                                {String(i + 1).padStart(2, '0')}
                                            </span>
                                            <span className="font-display font-bold text-xl md:text-2xl tracking-tight text-white">
                                                {item.label}
                                            </span>
                                        </div>
                                        <span className="font-body font-light text-[10px] uppercase tracking-widest text-gray-500 text-right max-w-[160px]">
                                            {item.detail}
                                        </span>
                                    </motion.div>
                                </motion.li>
                            ))}
                        </motion.ul>

                        {/* Location annotation */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.8, type: 'spring', stiffness: 100 }}
                            className="mt-12 inline-flex items-center gap-3 border border-white/5 px-6 py-3 bg-white/[0.02]"
                        >
                            <span className="text-base">📍</span>
                            <span className="font-display italic text-sm text-gray-400">
                                Based in {personalInfo.location}
                            </span>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    )
}