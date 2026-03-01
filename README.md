# APEX GYM — Premium Gym Website

A stunning, production-ready gym website built with **Next.js 14**, **JavaScript**, and **Tailwind CSS**.

---

## 🚀 Setup (2 minutes)

```bash
# 1. Navigate into the project
cd apex-gym

# 2. Install dependencies
npm install

# 3. Run the dev server
npm run dev

# 4. Open in browser
# http://localhost:3000
```

---

## 📁 Project Structure

```
apex-gym/
├── app/
│   ├── layout.js        # Root layout
│   ├── page.js          # Main page (assembles all sections)
│   └── globals.css      # Global styles, animations, custom cursor
├── components/
│   ├── Cursor.js        # Custom animated cursor
│   ├── Navbar.js        # Sticky nav with scroll effect + mobile menu
│   ├── Hero.js          # Full-screen hero with parallax + animations
│   ├── Marquee.js       # Scrolling ticker banner
│   ├── Stats.js         # Animated counter stats section
│   ├── Programs.js      # 6 program cards with hover effects
│   ├── Trainers.js      # Trainer profiles with social links
│   ├── Transformation.js # Before/after + animated progress bars
│   ├── Pricing.js       # 3-tier pricing with monthly/annual toggle
│   ├── Testimonials.js  # 6 member testimonials
│   ├── CTA.js           # Lead capture form with free trial offer
│   └── Footer.js        # Full footer with links and contact info
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── next.config.js
```

---

## ✨ Features

- **Custom cursor** with smooth lerp animation
- **Parallax hero** with mouse-tracking glow effect
- **Animated number counters** on scroll
- **Smooth fade-up animations** on all sections using IntersectionObserver
- **Animated progress bars** for transformation stats
- **Pricing toggle** (Monthly / Annual with 20% discount)
- **Lead capture form** with success state
- **Fully responsive** — mobile, tablet, desktop
- **Scrolling marquee** ticker
- **Sticky navbar** with scroll-aware styling

---

## 🎨 Customization

### Change Gym Name
Replace `APEX GYM` in `Navbar.js`, `Hero.js`, and `Footer.js`

### Change Colors
Edit `tailwind.config.js` — the primary accent is `red: "#e8001d"`

### Change Pricing
Edit the `plans` array in `components/Pricing.js`

### Add Real Photos
Replace the gradient backgrounds in `Hero.js` and `Trainers.js` with real `<Image>` components from Next.js

---

## 🏗️ Tech Stack

- **Next.js 14** (App Router)
- **JavaScript** (no TypeScript)
- **Tailwind CSS v3**
- **Lucide React** (icons)
- **Google Fonts** — Bebas Neue + Barlow + Barlow Condensed

---

## 💼 Using This As a Demo for Clients

1. Change the gym name and location in the relevant components
2. Run `npm run build && npm start` for production build
3. Deploy free on **Vercel**: `npx vercel`
4. Show the live link to your client

---

Built with ❤️ in Kolkata
