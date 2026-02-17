# Malvin Portfolio

Website portofolio profesional untuk **Malvin Saputra** — Engineering Lead dengan spesialisasi dalam Backend Architecture, AI Innovation, dan Platform Building. Website ini dibangun menggunakan **Next.js 14**, **Tailwind CSS**, dan animasi halus dengan nuansa dark & techy yang didesain khusus untuk menunjukkan keahlian teknis.

---

## 👨‍💻 Tentang Malvin

Malvin Saputra adalah seorang Engineering Lead yang saat ini bekerja di PT Erajaya Swasembada, Tbk. Beliau memiliki pengalaman luas dalam:

- **Backend Architecture** — Golang, Microservices, RESTful APIs, Design Patterns
- **AI & Innovation** — Python, LangChain, RAG, Vector Databases, LLMs
- **Platform Building** — Memimpin pengembangan QLeap Platform yang melayani 17,000+ karyawan
- **DevOps & Infrastructure** — Docker, CI/CD, AliCloud, ELK Stack, Prometheus, Grafana

### Pencapaian Utama

- 🏆 **AI Innovation Award** — Membangun AI Knowledge Assistant dengan RAG
- 👥 **17,000+ Users** — QLeap Platform di Erajaya Group
- ⚡ **30% Latency Reduction** — Migrasi PHP ke Golang
- 🚀 **40% Faster Release** — CI/CD Pipeline optimization

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) untuk melihat hasilnya.

### 3. Build untuk production

```bash
npm run build
```

---

## ✨ Fitur Website

Website portofolio ini dilengkapi dengan berbagai fitur:

- **Hero Section** — Animasi typing effect + statistik pencapaian
- **About Section** — Bio singkat + riwayat pendidikan
- **Skills Section** — Grid teknologi dengan kategori warna-warni
- **Experience Section** — Timeline pengalaman kerja dengan accordion
- **Projects Section** — Kartu proyek dengan metrik dampak
- **Contact Section** — Kartu kontak + CTA (Call to Action)
- **Smooth Animations** — Transisi halus menggunakan Framer Motion
- **Responsive Design** — Tampilan optimal di semua perangkat
- **Dark Theme** — Nuansa techy dengan warna cyan accent

---

## 🛠️ Teknologi yang Digunakan

| Teknologi | Kegunaan |
|-----------|----------|
| **Next.js 14** | React framework dengan App Router |
| **React 18** | UI library |
| **TypeScript** | Type-safe development |
| **Tailwind CSS** | Utility-first CSS framework |
| **Framer Motion** | Animation library |
| **Lucide React** | Icon library |

---

## 📁 Struktur Proyek

```
malvin-portfolio/
├── app/
│   ├── layout.tsx          # Root layout + metadata + fonts
│   ├── page.tsx            # Halaman utama (menggabungkan semua section)
│   └── globals.css         # Global styles + CSS variables + animations
├── components/
│   ├── Navbar.tsx          # Navigasi fixed dengan active section tracking
│   ├── Hero.tsx            # Hero dengan typing animation + stats
│   ├── About.tsx           # Bio + pendidikan + contact info
│   ├── Skills.tsx          # Tech stack grid dengan colored chips
│   ├── Experience.tsx      # Timeline accordion
│   ├── Projects.tsx        # Project cards dengan impact metrics
│   ├── Contact.tsx         # Contact cards + CTA
│   └── Footer.tsx          # Footer
├── lib/
│   └── data.ts             # ⭐ Semua konten ada di sini — edit file ini!
├── public/
│   └── (assets)            # Gambar, resume PDF, dll.
├── next.config.js          # Konfigurasi Next.js
├── tailwind.config.ts      # Konfigurasi Tailwind + custom colors
└── package.json            # Dependencies & scripts
```

---

## ✏️ Cara Kustomisasi

### Update konten
Semua data personal ada di **[`lib/data.ts`](lib/data.ts)**. Anda bisa mengedit:

- `profile` — nama, bio, email, telepon, linkedin
- `stats` — angka statistik pencapaian
- `skills` — kategori teknologi dan item
- `experiences` — riwayat pekerjaan
- `projects` — daftar proyek
- `education` — riwayat pendidikan

### Menambahkan foto
Tempatkan foto di `/public/`. Contoh: `malvin-photo.jpg`

Lalu di [`About.tsx`](components/About.tsx), tambahkan:
```tsx
import Image from 'next/image'
<Image src="/malvin-photo.jpg" alt="Malvin Saputra" width={300} height={300} />
```

### Menambahkan resume PDF
Tempatkan file PDF di `/public/`. Contoh: `malvin-resume.pdf`

Tombol download di Hero akan otomatis terhubung:
```tsx
<a href="/malvin-resume.pdf" download>Download Resume</a>
```

---

## 🌐 Deployment

### Option 1: Vercel CLI (paling mudah)
```bash
npm install -g vercel
vercel
```

### Option 2: GitHub + Vercel Dashboard
1. Push ke GitHub: `git init && git add . && git commit -m "init" && git push`
2. Buka [vercel.com](https://vercel.com) → Import project dari GitHub
3. Biarkan semua setting default → Deploy
4. Selesai! Website live di `malvin-portfolio.vercel.app`

### Option 3: Static export
```bash
npm run build
# Output di folder /out — upload ke hosting statis apapun (Netlify, GitHub Pages, dll)
```

---

## 🎨 Design System

| Token | Value |
|---|---|
| Background | `#0A0A0F` |
| Surface | `#111118` |
| Border | `#1E1E2E` |
| Cyan accent | `#00D4FF` |
| Text primary | `#E8E8F0` |
| Text secondary | `#8B8FA8` |
| Text muted | `#4B5063` |
| Font display | JetBrains Mono |
| Font body | Sora |

---

## 📝 Custom Domain

Setelah deploy di Vercel:
1. Pergi ke Project Settings → Domains
2. Tambahkan domain (misalnya `malvinsaputra.dev` atau `malvin.id`)
3. Update DNS records di registrar domain Anda
4. SSL otomatis aktif ✅

Registrar domain yang direkomendasikan: Niagahoster (Indonesia), Namecheap, atau Cloudflare.

---

## 📞 Kontak

- **Email:** [malvinsaputra14@gmail.com](mailto:malvinsaputra14@gmail.com)
- **LinkedIn:** [linkedin.com/in/malvin18](https://www.linkedin.com/in/malvin18/)
- **Lokasi:** Jakarta, Indonesia

---

## 📄 License

Proyek ini adalah portofolio pribadi Malvin Saputra. Anda bisa menggunakan kodenya sebagai referensi untuk membuat portofolio Anda sendiri.
