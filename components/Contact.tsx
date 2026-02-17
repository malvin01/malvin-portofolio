'use client'

import { useEffect, useRef } from 'react'
import { profile } from '@/lib/data'
import { Mail, Linkedin, Phone, ArrowUpRight } from 'lucide-react'

export default function Contact() {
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
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const contacts = [
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
      description: 'Best way to reach me',
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/malvin18',
      href: profile.linkedin,
      icon: Linkedin,
      description: 'Professional network',
    },
    {
      label: 'Phone / WhatsApp',
      value: profile.phone,
      href: `tel:${profile.phone}`,
      icon: Phone,
      description: 'Direct contact',
    },
  ]

  return (
    <section id="contact" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="reveal mb-16">
          <p className="font-mono text-xs tracking-widest mb-3" style={{ color: '#00D4FF' }}>
            {'// 05'}
          </p>
          <h2 className="font-sans font-bold text-4xl md:text-5xl" style={{ color: '#E8E8F0' }}>
            Get in Touch
          </h2>
          <div
            className="mt-4 h-px w-16"
            style={{ background: 'linear-gradient(to right, #00D4FF, transparent)' }}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: CTA copy */}
          <div className="space-y-6">
            <div className="reveal">
              <h3
                className="font-sans font-bold text-2xl md:text-3xl mb-4 leading-tight"
                style={{ color: '#E8E8F0' }}
              >
                Open to new{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #00D4FF, #7B8FF5)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  opportunities
                </span>
              </h3>
              <p className="text-base leading-relaxed" style={{ color: '#8B8FA8' }}>
                I&apos;m currently looking for Engineering Lead, Senior Backend Engineer, or Technical Architect roles. If you have an exciting challenge or want to discuss potential collaboration, I&apos;d love to hear from you.
              </p>
            </div>

            <div className="reveal">
              <div
                className="p-5 rounded-sm space-y-3"
                style={{
                  background: 'rgba(0, 212, 255, 0.04)',
                  border: '1px solid rgba(0, 212, 255, 0.12)',
                }}
              >
                <p className="font-mono text-xs tracking-widest uppercase mb-3" style={{ color: '#00D4FF' }}>
                  What I&apos;m looking for
                </p>
                {[
                  'Engineering Lead / Tech Lead roles',
                  'Senior Backend Engineer (Golang preferred)',
                  'Technical Architect positions',
                  'AI / ML Engineering opportunities',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#00D4FF' }} />
                    <span className="text-sm" style={{ color: '#8B8FA8' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Contact cards */}
          <div className="space-y-4">
            {contacts.map(({ label, value, href, icon: Icon, description }, i) => (
              <a
                key={i}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="reveal flex items-center gap-5 p-5 rounded-sm transition-all duration-300 group"
                style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid #1E1E2E',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.25)'
                  e.currentTarget.style.background = 'rgba(0, 212, 255, 0.04)'
                  e.currentTarget.style.transform = 'translateX(4px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#1E1E2E'
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)'
                  e.currentTarget.style.transform = 'translateX(0)'
                }}
              >
                <div
                  className="w-10 h-10 flex items-center justify-center rounded-sm flex-shrink-0"
                  style={{
                    background: 'rgba(0, 212, 255, 0.08)',
                    border: '1px solid rgba(0, 212, 255, 0.15)',
                  }}
                >
                  <Icon size={18} style={{ color: '#00D4FF' }} />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-mono text-xs tracking-widest uppercase mb-0.5" style={{ color: '#4B5063' }}>
                    {label}
                  </p>
                  <p className="text-sm font-medium truncate" style={{ color: '#E8E8F0' }}>
                    {value}
                  </p>
                  <p className="text-xs" style={{ color: '#4B5063' }}>
                    {description}
                  </p>
                </div>

                <ArrowUpRight
                  size={16}
                  style={{ color: '#4B5063', flexShrink: 0, transition: 'color 0.2s, transform 0.2s' }}
                  className="group-hover:text-[#00D4FF] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
