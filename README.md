# Arka Studio — Design Agency Homepage

A modern, responsive design agency homepage built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

## 🚀 Live Demo

[Deploy on Vercel](#) ← Add your Vercel URL here

---

## 🛠 Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| Next.js | 14.2.5 | Framework (App Router) |
| React | 18 | UI library |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 3.4 | Utility-first styling |
| Google Fonts | — | Syne + Inter typefaces |
| Next/Image | built-in | Optimized images |

---

## 📦 Setup Instructions

### Prerequisites
- Node.js 18.17+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/design-agency.git
cd design-agency

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

---

## 📁 Folder Structure

```
design-agency/
├── app/
│   ├── globals.css       # Global styles, CSS variables, animations
│   ├── layout.tsx        # Root layout with SEO metadata
│   └── page.tsx          # Main page (assembles sections)
├── components/
│   ├── Navbar.tsx        # Sticky nav with dark mode toggle + mobile menu
│   ├── Hero.tsx          # Hero section with morphing SVG blob
│   ├── Services.tsx      # Service cards with scroll-reveal
│   ├── Portfolio.tsx     # 6-project grid with hover effects
│   ├── Contact.tsx       # Contact form with validation + success state
│   └── Footer.tsx        # Simple footer
├── public/               # Static assets
├── tailwind.config.ts    # Tailwind configuration with custom tokens
├── next.config.mjs       # Next.js config (image domains)
└── README.md
```

---

## ✨ Features

### Core Requirements
- ✅ Hero section (agency name, tagline, CTA, gradient background)
- ✅ Services section (4 cards with icons, titles, descriptions)
- ✅ Portfolio section (6-project grid with image thumbnails + titles)
- ✅ Contact section (name, email, message, submit button)

### Technical
- ✅ Next.js 14 with App Router
- ✅ Functional components only
- ✅ Separate component files per section
- ✅ Fully responsive (mobile-first)
- ✅ TypeScript throughout
- ✅ Tailwind CSS
- ✅ `next/image` for optimized images
- ✅ SEO metadata (title, description, OG tags, robots)

### Bonus Features
- ✅ Dark mode toggle (persists via CSS class)
- ✅ Form validation with inline error messages
- ✅ Success message after form submission
- ✅ Scroll-triggered fade-in animations (IntersectionObserver)
- ✅ Hover micro-interactions on all cards
- ✅ Morphing SVG blob animation in hero
- ✅ Animated gradient background
- ✅ Mobile hamburger menu

---

## 🎨 Design Decisions

**Typography:** Syne (display/headings) + Inter (body) — chosen for the contrast between Syne's geometric character and Inter's readability at small sizes.

**Palette:** Deep navy (#0A0F1E) background with electric indigo (#6366F1) as the primary accent and warm amber (#F59E0B) as a secondary pop. Kept intentionally dark and minimal to let the work breathe.

**Signature element:** The morphing SVG blob in the hero that slowly transitions between shapes using CSS path transitions — atmospheric but restrained.

**Animations:** IntersectionObserver-driven staggered reveals for cards/content rather than flashy motion that distracts from content.

---

## 📝 Assumptions

- Form submission is simulated (1.4s loading → success state). In production, wire to an email API like Resend or Formspree.
- Portfolio images are sourced from Unsplash for demo purposes.
- Dark mode defaults to `true` (dark-first design).

---

## 📜 License

MIT — free to use and modify for your submission.
