'use client'

import { useEffect, useRef, useState } from 'react'
import { experiences } from '@/lib/data'
import { ChevronDown, MapPin, CalendarDays } from 'lucide-react'

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = useState<number | null>(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120)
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
    <section id="experience" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="reveal mb-16">
          <p className="font-mono text-xs tracking-widest mb-3" style={{ color: '#00D4FF' }}>
            {'// 03'}
          </p>
          <h2 className="font-sans font-bold text-4xl md:text-5xl" style={{ color: '#E8E8F0' }}>
            Experience
          </h2>
          <div
            className="mt-4 h-px w-16"
            style={{ background: 'linear-gradient(to right, #00D4FF, transparent)' }}
          />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-4 top-0 bottom-0 w-px hidden md:block"
            style={{ background: 'linear-gradient(to bottom, #00D4FF, #1E1E2E, transparent)' }}
          />

          <div className="space-y-6">
            {experiences.map((exp, i) => (
              <div key={i} className="reveal md:pl-14 relative">
                {/* Timeline dot */}
                <div
                  className="hidden md:flex absolute left-0 top-6 w-8 h-8 items-center justify-center rounded-full border-2 z-10"
                  style={{
                    borderColor: expanded === i ? '#00D4FF' : '#1E1E2E',
                    background: expanded === i ? 'rgba(0, 212, 255, 0.1)' : '#0A0A0F',
                    transition: 'all 0.3s',
                    boxShadow: expanded === i ? '0 0 12px rgba(0, 212, 255, 0.3)' : 'none',
                  }}
                >
                  <span className="font-mono text-xs font-bold" style={{ color: expanded === i ? '#00D4FF' : '#4B5063' }}>
                    {i + 1}
                  </span>
                </div>

                {/* Card */}
                <div
                  className="rounded-sm overflow-hidden transition-all duration-300 cursor-pointer"
                  style={{
                    background: expanded === i ? 'rgba(0, 212, 255, 0.04)' : 'rgba(255, 255, 255, 0.02)',
                    border: `1px solid ${expanded === i ? 'rgba(0, 212, 255, 0.2)' : '#1E1E2E'}`,
                  }}
                  onClick={() => setExpanded(expanded === i ? null : i)}
                >
                  {/* Card header */}
                  <div className="p-6 flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      {/* Company & badge */}
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="font-sans font-bold text-base" style={{ color: '#E8E8F0' }}>
                          {exp.company}
                        </span>
                        {exp.badge && (
                          <span
                            className="font-mono text-xs px-2 py-0.5 rounded-sm"
                            style={{
                              background: 'rgba(255, 193, 7, 0.1)',
                              border: '1px solid rgba(255, 193, 7, 0.25)',
                              color: '#FFC107',
                            }}
                          >
                            {exp.badge}
                          </span>
                        )}
                      </div>

                      {/* Role */}
                      <p className="font-mono text-sm mb-1" style={{ color: '#00D4FF' }}>
                        {exp.role}
                      </p>
                      {exp.subtitle && (
                        <p className="font-mono text-xs" style={{ color: '#8B8FA8' }}>
                          {exp.subtitle}
                        </p>
                      )}

                      {/* Meta */}
                      <div className="flex flex-wrap items-center gap-4 mt-3">
                        <div className="flex items-center gap-1.5">
                          <CalendarDays size={12} style={{ color: '#4B5063' }} />
                          <span className="font-mono text-xs" style={{ color: '#4B5063' }}>
                            {exp.period}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin size={12} style={{ color: '#4B5063' }} />
                          <span className="font-mono text-xs" style={{ color: '#4B5063' }}>
                            {exp.location}
                          </span>
                        </div>
                      </div>
                    </div>

                    <ChevronDown
                      size={18}
                      style={{
                        color: '#4B5063',
                        transform: expanded === i ? 'rotate(180deg)' : 'rotate(0)',
                        transition: 'transform 0.3s',
                        flexShrink: 0,
                      }}
                    />
                  </div>

                  {/* Expanded content */}
                  {expanded === i && (
                    <div className="px-6 pb-6 space-y-4">
                      <div
                        className="h-px"
                        style={{ background: 'rgba(0, 212, 255, 0.1)' }}
                      />

                      {/* Highlights */}
                      <ul className="space-y-3">
                        {exp.highlights.map((h, j) => (
                          <li key={j} className="flex items-start gap-3">
                            <span
                              className="mt-2 w-1 h-1 rounded-full flex-shrink-0"
                              style={{ background: '#00D4FF' }}
                            />
                            <p className="text-sm leading-relaxed" style={{ color: '#8B8FA8' }}>
                              {h}
                            </p>
                          </li>
                        ))}
                      </ul>

                      {/* Tech chips */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="font-mono text-xs px-2.5 py-1 rounded-sm"
                            style={{
                              background: 'rgba(0, 212, 255, 0.06)',
                              border: '1px solid rgba(0, 212, 255, 0.15)',
                              color: '#8B8FA8',
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
