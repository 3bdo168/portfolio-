import { motion } from 'framer-motion'

export default function SectionHeader({ index, label, title }) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(4px)' }}
      whileInView={{ opacity: 1, filter: 'blur(0px)' }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mb-20"
    >
      {/* Top row: label + line + index */}
      <div className="flex items-center gap-4 mb-8">
        <span className="font-label text-[10px] uppercase tracking-[0.3em] text-gray-500">
          {label}
        </span>
        <span className="flex-1 h-[1px] bg-white/5" />
        <span className="font-label text-[10px] uppercase tracking-[0.3em] text-gray-500">
          {index}
        </span>
      </div>

      {title && (
        <h2 className="font-display italic font-black text-5xl md:text-6xl text-white">
          {title}
        </h2>
      )}
    </motion.div>
  )
}
