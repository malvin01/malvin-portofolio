'use client'

import { useEffect, useRef } from 'react'
import { projects } from '@/lib/data'
import { TrendingUp, ExternalLink } from 'lucide-react'

const typeColors: Record<string, string> = {
  'Enterprise Platform': '#00D4FF',
  'AI / ML': '#A855F7',
  Architecture: '#F59E0B',
  DevOps: '#10B981',
}

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const featured = projects.filter((p) => p.highlight)
  const others = projects.filter((p) => !p.highlight)

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 px-6"
      style={{ background: 'rgba(255,255,255,0.01)' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="reveal mb-16">
          <p className="font-mono text-xs tracking-widest mb-3" style={{ color: '#00D4FF' }}>
            {'// 04'}
          </p>
          <h2 className="font-sans font-bold text-4xl md:text-5xl" style={{ color: '#E8E8F0' }}>
            Projects
          </h2>
          <div
            className="mt-4 h-px w-16"
            style={{ background: 'linear-gradient(to right, #00D4FF, transparent)' }}
          />
        </div>

        {/* Featured projects */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {featured.map((project, i) => {
            const typeColor = typeColors[project.type] || '#00D4FF'
            return (
              <div
                key={i}
                className="reveal rounded-sm overflow-hidden transition-all duration-300 group relative"
                style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid #1E1E2E',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = `${typeColor}40`
                  e.currentTarget.style.background = `${typeColor}05`
                  e.currentTarget.style.transform = 'translateY(-2px)'
                  e.currentTarget.style.boxShadow = `0 8px 32px ${typeColor}15`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#1E1E2E'
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)'
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                {/* Type badge */}
                <div className="px-6 pt-6 pb-0 flex items-center justify-between">
                  <span
                    className="font-mono text-xs px-2.5 py-1 rounded-sm"
                    style={{
                      background: `${typeColor}15`,
                      border: `1px solid ${typeColor}30`,
                      color: typeColor,
                    }}
                  >
                    {project.type}
                  </span>
                  <ExternalLink size={14} style={{ color: '#4B5063' }} />
                </div>

                <div className="p-6">
                  {/* Title */}
                  <h3 className="font-sans font-bold text-xl mb-1" style={{ color: '#E8E8F0' }}>
                    {project.title}
                  </h3>
                  <p className="font-mono text-xs mb-4" style={{ color: typeColor }}>
                    {project.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-sm leading-relaxed mb-6" style={{ color: '#8B8FA8' }}>
                    {project.description}
                  </p>

                  {/* Impact metrics */}
                  <div
                    className="p-4 rounded-sm mb-5"
                    style={{
                      background: `${typeColor}08`,
                      border: `1px solid ${typeColor}18`,
                    }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <TrendingUp size={12} style={{ color: typeColor }} />
                      <span className="font-mono text-xs tracking-widest uppercase" style={{ color: typeColor }}>
                        Impact
                      </span>
                    </div>
                    <ul className="space-y-1.5">
                      {project.impact.map((imp, j) => (
                        <li key={j} className="flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: typeColor }} />
                          <span className="text-xs" style={{ color: '#E8E8F0' }}>
                            {imp}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-xs px-2.5 py-1 rounded-sm"
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid #1E1E2E',
                          color: '#8B8FA8',
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Other projects */}
        <div className="grid md:grid-cols-2 gap-6">
          {others.map((project, i) => {
            const typeColor = typeColors[project.type] || '#00D4FF'
            return (
              <div
                key={i}
                className="reveal p-6 rounded-sm transition-all duration-300"
                style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid #1E1E2E',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = `${typeColor}30`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#1E1E2E'
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="font-mono text-xs px-2 py-0.5 rounded-sm"
                    style={{
                      background: `${typeColor}12`,
                      border: `1px solid ${typeColor}25`,
                      color: typeColor,
                    }}
                  >
                    {project.type}
                  </span>
                </div>

                <h3 className="font-sans font-semibold text-base mb-1" style={{ color: '#E8E8F0' }}>
                  {project.title}
                </h3>
                <p className="font-mono text-xs mb-3" style={{ color: typeColor }}>
                  {project.subtitle}
                </p>
                <p className="text-sm leading-relaxed mb-4" style={{ color: '#8B8FA8' }}>
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs px-2 py-0.5 rounded-sm"
                      style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid #1E1E2E',
                        color: '#4B5063',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
