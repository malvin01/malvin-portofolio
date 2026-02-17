'use client'

import { useEffect, useRef } from 'react'
import { skills } from '@/lib/data'

// Tech color mapping for visual variety
const techColors: Record<string, string> = {
  Golang: '#00ADD8',
  'React.js': '#61DAFB',
  Python: '#3776AB',
  Docker: '#2496ED',
  TypeScript: '#3178C6',
  'SQL Server': '#CC2927',
  LangChain: '#1C3F60',
  Prometheus: '#E6522C',
  Grafana: '#F46800',
  Dynatrace: '#1496FF',
  Laravel: '#FF2D20',
  PHP: '#777BB4',
  JavaScript: '#F7DF1E',
  'ELK Stack': '#005571',
}

function getColor(tech: string): string {
  return techColors[tech] || '#00D4FF'
}

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 80)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-24 px-6"
      style={{ background: 'rgba(255,255,255,0.01)' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="reveal mb-16">
          <p className="font-mono text-xs tracking-widest mb-3" style={{ color: '#00D4FF' }}>
            {'// 02'}
          </p>
          <h2 className="font-sans font-bold text-4xl md:text-5xl" style={{ color: '#E8E8F0' }}>
            Tech Stack
          </h2>
          <div
            className="mt-4 h-px w-16"
            style={{ background: 'linear-gradient(to right, #00D4FF, transparent)' }}
          />
        </div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group, i) => (
            <div
              key={i}
              className="reveal p-6 rounded-sm transition-all duration-300 group"
              style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid #1E1E2E',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.2)'
                e.currentTarget.style.background = 'rgba(0, 212, 255, 0.03)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#1E1E2E'
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)'
              }}
            >
              {/* Category label */}
              <div className="flex items-center gap-2 mb-5">
                <div
                  className="w-1 h-4 rounded-full"
                  style={{ background: '#00D4FF' }}
                />
                <h3 className="font-mono text-xs tracking-widest uppercase" style={{ color: '#8B8FA8' }}>
                  {group.category}
                </h3>
              </div>

              {/* Tech chips */}
              <div className="flex flex-wrap gap-2">
                {group.items.map((tech) => {
                  const color = getColor(tech)
                  return (
                    <span
                      key={tech}
                      className="font-mono text-xs px-3 py-1.5 rounded-sm transition-all duration-200 cursor-default"
                      style={{
                        background: `${color}12`,
                        border: `1px solid ${color}28`,
                        color: color,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = `${color}22`
                        e.currentTarget.style.borderColor = `${color}50`
                        e.currentTarget.style.boxShadow = `0 0 8px ${color}30`
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = `${color}12`
                        e.currentTarget.style.borderColor = `${color}28`
                        e.currentTarget.style.boxShadow = 'none'
                      }}
                    >
                      {tech}
                    </span>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Leadership note */}
        <div
          className="reveal mt-8 p-5 rounded-sm"
          style={{
            background: 'rgba(255,255,255,0.015)',
            border: '1px solid #1E1E2E',
          }}
        >
          <div className="flex items-start gap-4">
            <div
              className="w-8 h-8 flex items-center justify-center rounded-sm flex-shrink-0 mt-0.5"
              style={{ background: 'rgba(0, 212, 255, 0.08)', border: '1px solid rgba(0, 212, 255, 0.15)' }}
            >
              <span style={{ color: '#00D4FF', fontSize: '12px' }}>★</span>
            </div>
            <div>
              <h4 className="font-mono text-xs tracking-widest uppercase mb-1" style={{ color: '#00D4FF' }}>
                Leadership & Soft Skills
              </h4>
              <p className="text-sm" style={{ color: '#8B8FA8' }}>
                Engineering Leadership · Stakeholder Management · Agile / Scrum · Cross-functional Team Coordination · Technical Consulting · Requirement Analysis
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
