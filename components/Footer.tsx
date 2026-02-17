import { profile } from '@/lib/data'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="py-8 px-6 border-t"
      style={{ borderColor: '#1E1E2E' }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs" style={{ color: '#4B5063' }}>
          © {year} Malvin Saputra — Built with Next.js & Tailwind CSS
        </p>

        <div className="flex items-center gap-2 font-mono text-xs" style={{ color: '#4B5063' }}>
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: '#00D4FF', boxShadow: '0 0 6px #00D4FF' }}
          />
          {profile.location}
        </div>
      </div>
    </footer>
  )
}
