'use client'

import { useEffect, useState } from 'react'
import { profile, stats } from '@/lib/data'
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'

const typingTexts = [
  'Engineering Lead',
  'Backend Architect',
  'AI Innovator',
  'Platform Builder',
]

export default function Hero() {
  const [displayText, setDisplayText] = useState('')
  const [textIndex, setTextIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = typingTexts[textIndex]
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayText(current.slice(0, charIndex + 1))
          if (charIndex + 1 === current.length) {
            setTimeout(() => setIsDeleting(true), 1800)
          } else {
            setCharIndex((c) => c + 1)
          }
        } else {
          setDisplayText(current.slice(0, charIndex - 1))
          if (charIndex - 1 === 0) {
            setIsDeleting(false)
            setTextIndex((i) => (i + 1) % typingTexts.length)
            setCharIndex(0)
          } else {
            setCharIndex((c) => c - 1)
          }
        }
      },
      isDeleting ? 40 : 80
    )
    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, textIndex])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 grid-bg"
    >
      {/* Hero gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(0, 212, 255, 0.1), transparent 70%)',
        }}
      />

      {/* Floating orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0, 212, 255, 0.04) 0%, transparent 70%)',
          animation: 'float 8s ease-in-out infinite',
        }}
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(123, 143, 245, 0.05) 0%, transparent 70%)',
          animation: 'float 10s ease-in-out infinite reverse',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 font-mono text-xs px-4 py-2 rounded-full border mb-8"
          style={{
            borderColor: 'rgba(0, 212, 255, 0.2)',
            background: 'rgba(0, 212, 255, 0.05)',
            color: '#00D4FF',
            animation: 'fadeUp 0.5s ease-out forwards',
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#00D4FF]"
            style={{ boxShadow: '0 0 6px #00D4FF', animation: 'pulse 2s infinite' }}
          />
          Open to new opportunities · Jakarta, Indonesia
        </div>

        {/* Name */}
        <h1
          className="font-sans font-extrabold tracking-tight mb-4"
          style={{
            fontSize: 'clamp(3rem, 8vw, 6rem)',
            lineHeight: 1.05,
            animation: 'fadeUp 0.6s 0.1s ease-out both',
          }}
        >
          {profile.name}
        </h1>

        {/* Typing title */}
        <div
          className="font-mono text-xl md:text-2xl mb-6 h-8"
          style={{ animation: 'fadeUp 0.6s 0.2s ease-out both' }}
        >
          <span style={{ color: '#8B8FA8' }}>{'// '}</span>
          <span style={{ color: '#00D4FF' }}>{displayText}</span>
          <span
            style={{
              color: '#00D4FF',
              animation: 'blink 1s step-end infinite',
            }}
          >
            |
          </span>
        </div>

        {/* Bio */}
        <p
          className="max-w-2xl mx-auto text-base md:text-lg leading-relaxed mb-10"
          style={{
            color: '#8B8FA8',
            animation: 'fadeUp 0.6s 0.3s ease-out both',
          }}
        >
          {profile.bio}
        </p>

        {/* CTAs */}
        <div
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
          style={{ animation: 'fadeUp 0.6s 0.4s ease-out both' }}
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 font-mono text-sm font-medium rounded-sm transition-all duration-300"
            style={{
              background: 'rgba(0, 212, 255, 0.1)',
              border: '1px solid rgba(0, 212, 255, 0.4)',
              color: '#00D4FF',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(0, 212, 255, 0.18)'
              e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 212, 255, 0.25)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(0, 212, 255, 0.1)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            View My Work
          </a>
          <a
            href="/malvin-resume.pdf"
            download
            className="inline-flex items-center gap-2 px-6 py-3 font-mono text-sm font-medium rounded-sm transition-all duration-300"
            style={{
              border: '1px solid #1E1E2E',
              color: '#E8E8F0',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.3)'
              e.currentTarget.style.color = '#00D4FF'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#1E1E2E'
              e.currentTarget.style.color = '#E8E8F0'
            }}
          >
            Download Resume
          </a>
          <a
            href="mailto:malvinsaputra14@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 font-mono text-sm font-medium rounded-sm transition-all duration-300"
            style={{
              border: '1px solid #1E1E2E',
              color: '#E8E8F0',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.3)'
              e.currentTarget.style.color = '#00D4FF'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#1E1E2E'
              e.currentTarget.style.color = '#E8E8F0'
            }}
          >
            <Mail size={14} />
            Get in Touch
          </a>
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12"
          style={{ animation: 'fadeUp 0.6s 0.5s ease-out both' }}
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center p-4 rounded-sm"
              style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid #1E1E2E',
              }}
            >
              <span
                className="font-mono font-bold text-2xl md:text-3xl"
                style={{ color: '#00D4FF' }}
              >
                {stat.value}
              </span>
              <span className="font-sans text-xs mt-1 text-center" style={{ color: '#8B8FA8' }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Social links */}
        <div
          className="flex items-center justify-center gap-4"
          style={{ animation: 'fadeUp 0.6s 0.6s ease-out both' }}
        >
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-sm border transition-all duration-200"
            style={{ borderColor: '#1E1E2E', color: '#8B8FA8' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.3)'
              e.currentTarget.style.color = '#00D4FF'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#1E1E2E'
              e.currentTarget.style.color = '#8B8FA8'
            }}
            aria-label="LinkedIn"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="p-2.5 rounded-sm border transition-all duration-200"
            style={{ borderColor: '#1E1E2E', color: '#8B8FA8' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.3)'
              e.currentTarget.style.color = '#00D4FF'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#1E1E2E'
              e.currentTarget.style.color = '#8B8FA8'
            }}
            aria-label="Email"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity hover:opacity-70"
        style={{ color: '#4B5063', animation: 'fadeIn 1s 1s ease-out both' }}
      >
        <span className="font-mono text-xs tracking-widest">SCROLL</span>
        <ArrowDown size={14} style={{ animation: 'float 2s ease-in-out infinite' }} />
      </a>
    </section>
  )
}
