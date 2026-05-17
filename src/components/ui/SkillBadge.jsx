export default function SkillBadge({ skill }) {
    return (
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 text-xs font-label uppercase tracking-widest text-gray-400 hover:bg-[#34d399]/10 hover:border-[#34d399]/30 hover:text-[#34d399] transition-all duration-300 cursor-default">
            {skill}
        </div>
    )
}