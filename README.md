# Saad Amjad - Portfolio Website

A modern, responsive portfolio website showcasing my work as a Full-Stack Developer. Built with Next.js 14, TypeScript, and Tailwind CSS, featuring smooth animations and a premium gradient design.

🌐 **Live Demo:** [https://saad-portfolio-deployment.vercel.app/](https://saad-portfolio-deployment.vercel.app/)

---

## ✨ Features

- 🎨 **Modern Design** - Premium gradient color palette (Indigo → Purple → Pink)
- 📱 **Fully Responsive** - Mobile-first design, works on all devices
- ⚡ **Fast Performance** - Built with Next.js 14 for optimal speed
- 💫 **Smooth Animations** - Framer Motion for elegant transitions
- 📧 **Contact Form** - EmailJS integration for direct messages
- 🎯 **SEO Optimized** - Meta tags, sitemap, and structured data
- ♿ **Accessible** - WCAG 2.1 AA compliant
- 🌙 **Premium UI** - Enhanced hover effects and micro-interactions

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** Inter & Space Grotesk (Google Fonts)

### Backend & Services
- **Contact Form:** EmailJS
- **Hosting:** Vercel
- **Version Control:** Git & GitHub

---

## 📂 Project Structure

```
saad-amjad-portfolio/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── globals.css        # Global styles
│   ├── sitemap.ts         # SEO sitemap
│   └── manifest.ts        # PWA manifest
├── components/
│   ├── layout/            # Header, Footer
│   ├── sections/          # Hero, About, Projects, Skills, Experience, Contact
│   └── ui/                # Reusable components (Button, Card, Input, etc.)
├── lib/                   # Utilities and data
├── types/                 # TypeScript types
└── public/               # Static assets
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/saadamjad44/SaadAmjad-Portfolio.git
cd SaadAmjad-Portfolio
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up environment variables:**

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

Get your EmailJS keys from: https://www.emailjs.com/

4. **Run development server:**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📧 EmailJS Setup

The contact form uses EmailJS to send messages directly to your email.

1. Create account at https://www.emailjs.com/
2. Add Gmail service
3. Create email template
4. Copy Service ID, Template ID, and Public Key
5. Add to `.env.local` file

See `EMAILJS_SETUP.md` for detailed instructions.

---

## 🎨 Design Features

### Color Palette
- **Primary Gradient:** Indigo (#6366F1) → Purple (#764BA2) → Pink (#F5576C)
- **Text:** Slate 900 (#0F172A)
- **Background:** Slate 50 (#F8FAFC)

### Sections
1. **Hero** - Full-screen introduction with animated gradient background
2. **About** - Professional bio with stats cards
3. **Projects** - Featured work with filtering and hover effects
4. **Skills** - Animated progress bars with shimmer effect
5. **Experience** - Timeline layout with work history and education
6. **Contact** - Form with EmailJS integration and social links

### Animations
- Floating background blobs
- Gradient text effects
- Smooth hover transitions
- Shimmer progress bars
- Scale and lift effects

---

## 📱 Responsive Breakpoints

- **Mobile:** 320px - 767px
- **Tablet:** 768px - 1023px
- **Desktop:** 1024px - 1279px
- **Large Desktop:** 1280px+

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables (EmailJS keys)
5. Click "Deploy"

Your site will be live in 2-3 minutes!

See `DEPLOYMENT.md` for detailed instructions.

---

## 📊 Performance

- ⚡ Lighthouse Performance: 90+
- ♿ Lighthouse Accessibility: 95+
- 🎯 Lighthouse Best Practices: 95+
- 🔍 Lighthouse SEO: 100

---

## 🤝 Connect With Me

- **Email:** saadamjad.mah@gmail.com
- **GitHub:** [@saadamjad44](https://github.com/saadamjad44)
- **LinkedIn:** [Saad Amjad](https://www.linkedin.com/in/saad-amjad-5922b63a9/)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- **Design Inspiration:** Modern portfolio trends 2024-2026
- **Images:** [Unsplash](https://unsplash.com) (royalty-free)
- **Icons:** [Lucide](https://lucide.dev)
- **Fonts:** [Google Fonts](https://fonts.google.com)

---

## 📝 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

---

**Built with ❤️ by Saad Amjad**

*Last Updated: March 2026*
