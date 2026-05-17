export default function ProjectCard({ project, featured }) {
    const colorMap = {
        purple: { accent: '#6c63ff', bg: 'rgba(108,99,255,0.08)', border: 'rgba(108,99,255,0.25)', glow: 'rgba(108,99,255,0.15)' },
        teal: { accent: '#43e8d8', bg: 'rgba(67,232,216,0.08)', border: 'rgba(67,232,216,0.25)', glow: 'rgba(67,232,216,0.15)' },
        pink: { accent: '#ff6584', bg: 'rgba(255,101,132,0.08)', border: 'rgba(255,101,132,0.25)', glow: 'rgba(255,101,132,0.15)' },
    }
    const c = colorMap[project.color] || colorMap.purple

    return (
        <div
            className={featured ? 'featured-card' : ''}
            style={{
                background: 'rgba(255,255,255,0.02)',
                border: `1px solid rgba(255,255,255,0.07)`,
                borderRadius: '20px',
                overflow: 'hidden',
                display: featured ? 'grid' : 'flex',
                gridTemplateColumns: featured ? '1fr 1fr' : undefined,
                flexDirection: featured ? undefined : 'column',
                transition: 'transform 0.3s, border-color 0.3s, box-shadow 0.3s',
                cursor: 'default',
            }}
            onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-6px)'
                e.currentTarget.style.borderColor = c.border
                e.currentTarget.style.boxShadow = `0 20px 60px ${c.glow}`
            }}
            onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
                e.currentTarget.style.boxShadow = 'none'
            }}
        >
            {/* Visual */}
            <div style={{
                height: featured ? '100%' : '200px',
                minHeight: featured ? '280px' : undefined,
                background: `linear-gradient(135deg, #0a0a0f, #18181f)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
            }}>
                {/* Glow blob */}
                <div style={{
                    position: 'absolute',
                    width: '200px', height: '200px',
                    borderRadius: '50%',
                    background: `radial-gradient(circle, ${c.glow} 0%, transparent 70%)`,
                    top: '50%', left: '50%',
                    transform: 'translate(-50%,-50%)',
                }} />

                {/* Project name big */}
                <span style={{
                    fontFamily: 'Syne, sans-serif',
                    fontSize: featured ? '4rem' : '3rem',
                    fontWeight: 800,
                    color: c.accent,
                    opacity: 0.15,
                    letterSpacing: '-0.04em',
                    position: 'relative',
                    zIndex: 1,
                    userSelect: 'none',
                }}>
                    {project.title}
                </span>

                {/* Featured badge */}
                {featured && (
                    <div style={{
                        position: 'absolute',
                        top: '1rem', left: '1rem',
                        fontSize: '0.68rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        color: c.accent,
                        background: c.bg,
                        border: `1px solid ${c.border}`,
                        padding: '4px 10px',
                        borderRadius: '4px',
                        fontWeight: 500,
                    }}>
                        Featured
                    </div>
                )}
            </div>

            {/* Info */}
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>

                {/* Tags */}
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '1rem' }}>
                    {project.tags.map(tag => (
                        <span
                            key={tag}
                            style={{
                                fontSize: '0.68rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.08em',
                                padding: '3px 10px',
                                borderRadius: '4px',
                                color: c.accent,
                                background: c.bg,
                                border: `1px solid ${c.border}`,
                                fontWeight: 500,
                            }}
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Title */}
                <h3 style={{
                    fontFamily: 'Syne, sans-serif',
                    fontSize: featured ? '1.8rem' : '1.3rem',
                    fontWeight: 800,
                    marginBottom: '0.3rem',
                    color: '#f0f0f8',
                }}>
                    {project.title}
                </h3>

                {/* Subtitle */}
                <p style={{
                    fontSize: '0.8rem',
                    color: c.accent,
                    marginBottom: '0.75rem',
                    fontWeight: 500,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                }}>
                    {project.subtitle}
                </p>

                {/* Description */}
                <p style={{
                    fontSize: '0.9rem',
                    color: '#888896',
                    lineHeight: 1.7,
                    marginBottom: '1.5rem',
                }}>
                    {project.description}
                </p>

                {/* Links */}
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    {project.github && project.github !== '#' && (
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            style={{
                                fontSize: '0.82rem',
                                fontWeight: 500,
                                color: '#f0f0f8',
                                border: '1px solid rgba(255,255,255,0.12)',
                                padding: '8px 16px',
                                borderRadius: '8px',
                                textDecoration: 'none',
                                transition: 'all 0.2s',
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)'
                                e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'
                                e.currentTarget.style.background = 'transparent'
                            }}
                        >
                            GitHub →
                        </a>
                    )}
                    {project.live && project.live !== '#' && (
                        <a
                            href={project.live}
                            target="_blank"
                            rel="noreferrer"
                            style={{
                                fontSize: '0.82rem',
                                fontWeight: 500,
                                color: 'white',
                                background: c.accent,
                                padding: '8px 16px',
                                borderRadius: '8px',
                                textDecoration: 'none',
                                border: 'none',
                                transition: 'opacity 0.2s',
                            }}
                            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                        >
                            Live Demo ↗
                        </a>
                    )}
                </div>
            </div>
        </div>
    )
}