'use client'

import { useEffect, useRef } from 'react'
import { profile, education } from '@/lib/data'
import { GraduationCap, MapPin, Phone, Mail } from 'lucide-react'
import Image from 'next/image'

export default function About() {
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

  return (
    <section id="about" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="reveal mb-16">
          <p className="font-mono text-xs tracking-widest mb-3" style={{ color: '#00D4FF' }}>
            {'// 01'}
          </p>
          <h2 className="font-sans font-bold text-4xl md:text-5xl" style={{ color: '#E8E8F0' }}>
            About Me
          </h2>
          <div
            className="mt-4 h-px w-16"
            style={{ background: 'linear-gradient(to right, #00D4FF, transparent)' }}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left: Bio + contact */}
          <div className="space-y-8">
            <div className="reveal">
              <Image
                src="/malvin-photo.jpg"
                alt="Malvin Saputra"
                width={120}
                height={120}
                className="rounded-full border-2 object-cover"
                style={{ borderColor: 'rgba(0, 212, 255, 0.3)' }}
              />
            </div>

            <div className="reveal">
              <p className="text-base leading-loose" style={{ color: '#8B8FA8' }}>
                I&apos;m a strategic and hands-on{' '}
                <span style={{ color: '#E8E8F0' }}>Engineering Lead</span> with a passion for
                designing systems that scale. I thrive at the intersection of{' '}
                <span style={{ color: '#00D4FF' }}>backend architecture</span>,{' '}
                <span style={{ color: '#00D4FF' }}>AI innovation</span>, and technical leadership.
              </p>
            </div>

            <div className="reveal">
              <p className="text-base leading-loose" style={{ color: '#8B8FA8' }}>
                Currently at{' '}
                <span style={{ color: '#E8E8F0' }}>Erajaya Group</span>, I lead the QLeap platform
                — an enterprise HCIS system serving over 17,000 employees. My proudest achievement
                there was building an{' '}
                <span style={{ color: '#00D4FF' }}>AI Knowledge Assistant</span> that won the
                company&apos;s AI Innovation Award and reduced HR administrative workload by 60%.
              </p>
            </div>

            {/* Contact details */}
            <div className="reveal space-y-3">
              {[
                { icon: Mail, value: profile.email, href: `mailto:${profile.email}` },
                { icon: Phone, value: profile.phone, href: `tel:${profile.phone}` },
                { icon: MapPin, value: profile.location, href: null },
              ].map(({ icon: Icon, value, href }) => (
                <div key={value} className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 flex items-center justify-center rounded-sm flex-shrink-0"
                    style={{ background: 'rgba(0, 212, 255, 0.08)', border: '1px solid rgba(0, 212, 255, 0.15)' }}
                  >
                    <Icon size={14} style={{ color: '#00D4FF' }} />
                  </div>
                  {href ? (
                    <a
                      href={href}
                      className="font-mono text-sm transition-colors hover:text-[#00D4FF]"
                      style={{ color: '#8B8FA8' }}
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="font-mono text-sm" style={{ color: '#8B8FA8' }}>
                      {value}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Education */}
          <div className="space-y-6">
            <div className="reveal">
              <div className="flex items-center gap-3 mb-6">
                <GraduationCap size={18} style={{ color: '#00D4FF' }} />
                <h3 className="font-mono text-xs tracking-widest uppercase" style={{ color: '#8B8FA8' }}>
                  Education
                </h3>
              </div>

              <div className="space-y-4">
                {education.map((edu, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-sm transition-all duration-300 hover:border-[rgba(0,212,255,0.2)]"
                    style={{
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid #1E1E2E',
                    }}
                  >
                    <p className="font-sans font-semibold text-sm mb-1" style={{ color: '#E8E8F0' }}>
                      {edu.school}
                    </p>
                    <p className="text-sm mb-2" style={{ color: '#8B8FA8' }}>
                      {edu.degree}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs" style={{ color: '#4B5063' }}>
                        {edu.period}
                      </span>
                      <span
                        className="font-mono text-xs px-2 py-0.5 rounded-sm"
                        style={{
                          background: 'rgba(0, 212, 255, 0.08)',
                          color: '#00D4FF',
                          border: '1px solid rgba(0, 212, 255, 0.15)',
                        }}
                      >
                        GPA {edu.gpa}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Availability card */}
            <div
              className="reveal p-5 rounded-sm"
              style={{
                background: 'rgba(0, 212, 255, 0.04)',
                border: '1px solid rgba(0, 212, 255, 0.15)',
              }}
            >
              <div className="flex items-center gap-3 mb-2">
                <span
                  className="w-2 h-2 rounded-full bg-[#00D4FF]"
                  style={{ boxShadow: '0 0 8px #00D4FF', animation: 'pulse 2s infinite' }}
                />
                <span className="font-mono text-xs tracking-widest uppercase" style={{ color: '#00D4FF' }}>
                  Available for Opportunities
                </span>
              </div>
              <p className="text-sm" style={{ color: '#8B8FA8' }}>
                Open to Engineering Lead, Senior Backend Engineer, or Technical Architect roles.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
