# ARVR Portfolio — Konsham Korounganba

A minimalist, editorial-style portfolio website showcasing AR/VR and game design work.

🔗 **Live:** [arvrfolio.vercel.app](https://arvrfolio.vercel.app)

## ✨ Features

- **Clean editorial layout** — large serif typography, whitespace-driven design
- **Scrolling skills marquee** — auto-scrolling tech stack ticker
- **Horizontal project showcase** — image + info rows with hover animations
- **Dark about section** — contrasting section with profile photo and skill pills
- **Split contact section** — large CTA with social links
- **Scroll-triggered reveals** — IntersectionObserver-based entrance animations
- **Responsive** — works seamlessly on mobile, tablet, and desktop
- **Security hardened** — CSP headers, `rel="noopener noreferrer"` on external links

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| **Vite** | Build tool & dev server |
| **Vanilla JS** | Interactivity (no framework) |
| **Vanilla CSS** | Custom design system |
| **Google Fonts** | Inter + Instrument Serif |
| **Vercel** | Hosting & deployment |

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
├── index.html              # Main HTML
├── src/
│   ├── main.js             # JS — navbar, scroll reveal, mobile menu
│   └── style.css           # CSS — full design system
├── public/
│   └── images/             # Project & profile images
├── package.json
└── README.md
```

## 🔒 Security

- **0 npm vulnerabilities** (verified via `npm audit`)
- **Content Security Policy** meta tag restricting resource origins
- **`rel="noopener noreferrer"`** on all external links to prevent reverse tabnapping
- **No inline scripts** — all JS in external modules
- **No backend / API keys** — fully static, no attack surface

## 📄 License

MIT — feel free to fork and customize for your own portfolio.
