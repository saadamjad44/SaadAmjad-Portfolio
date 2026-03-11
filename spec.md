# Portfolio Website Specification – Saad Amjad
*Created: 2026-03-08*

---

## 1. Project Overview

**Project Name:** Saad Amjad Portfolio Website
**Project ID:** `saad-amjad-portfolio`
**Owner:** Saad Amjad
**Purpose:** Create a professional, modern minimalist portfolio website to showcase projects, skills, experience, and personal brand.

---

## 2. Technical Stack

| Component | Technology | Rationale |
|-----------|-----------|-----------|
| **Framework** | Next.js 14+ (App Router) | Modern React framework with excellent performance, SEO, and developer experience |
| **Styling** | Tailwind CSS v3+ | Utility-first CSS framework for rapid, consistent styling |
| **Language** | TypeScript | Type safety and better developer experience |
| **Animations** | Framer Motion | Smooth, performant animations for modern UX |
| **Icons** | Lucide React | Clean, consistent icon library |
| **Fonts** | Google Fonts (Inter + Space Grotesk) | Modern, professional typography |
| **Images** | Unsplash API / Pexels API | Royalty-free, high-quality images with proper attribution |
| **Hosting** | Vercel | Seamless Next.js deployment with edge optimization |
| **Version Control** | Git | Standard version control |

---

## 3. Design System

### 3.1 Design Style
**Modern Minimalist** – Clean, spacious layouts with bold typography, subtle animations, and a focus on content hierarchy.

### 3.2 Color Palette
```css
/* Primary Colors */
--primary: #0A0A0A (Rich Black)
--secondary: #F5F5F5 (Off White)
--accent: #3B82F6 (Blue 500)

/* Neutral Grays */
--gray-50: #FAFAFA
--gray-100: #F4F4F5
--gray-200: #E4E4E7
--gray-300: #D4D4D8
--gray-600: #52525B
--gray-900: #18181B

/* Semantic Colors */
--success: #10B981
--warning: #F59E0B
--error: #EF4444
```

### 3.3 Typography
- **Headings:** Space Grotesk (Bold, 700)
- **Body:** Inter (Regular 400, Medium 500, Semibold 600)
- **Scale:**
  - H1: 3.5rem (56px) / Mobile: 2.5rem (40px)
  - H2: 2.5rem (40px) / Mobile: 2rem (32px)
  - H3: 1.875rem (30px) / Mobile: 1.5rem (24px)
  - Body: 1rem (16px)
  - Small: 0.875rem (14px)

### 3.4 Spacing System
Tailwind default spacing scale (4px base unit): 1, 2, 3, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96

### 3.5 Responsive Breakpoints
```css
sm: 640px   /* Mobile landscape */
md: 768px   /* Tablet */
lg: 1024px  /* Desktop */
xl: 1280px  /* Large desktop */
2xl: 1536px /* Extra large */
```

---

## 4. Website Structure

### 4.1 Site Map
```
Home (Single Page Application with smooth scroll)
├── Hero Section
├── About Section
├── Projects/Portfolio Section
├── Skills & Expertise Section
├── Experience/Resume Section
└── Contact Section
```

### 4.2 Navigation
- **Type:** Fixed header with smooth scroll navigation
- **Items:** About | Projects | Skills | Experience | Contact
- **Mobile:** Hamburger menu with slide-in drawer
- **CTA Button:** "Download Resume" (primary action)

---

## 5. Section Specifications

### 5.1 Hero Section
**Purpose:** First impression, introduce Saad Amjad and value proposition

**Content:**
- Full-screen hero with gradient background
- Animated greeting text: "Hi, I'm Saad Amjad"
- Headline: "Full-Stack Developer & Creative Problem Solver" (AI-generated based on typical portfolio positioning)
- Subheadline: Brief 2-sentence introduction (AI-generated)
- CTA Buttons: "View My Work" (scroll to projects) + "Get In Touch" (scroll to contact)
- Animated scroll indicator
- Background: Subtle animated gradient or geometric patterns

**Interactions:**
- Fade-in animations on load
- Parallax scroll effect on background
- Hover effects on CTA buttons

---

### 5.2 About Section
**Purpose:** Personal story, background, and what makes Saad unique

**Content:**
- Section heading: "About Me"
- Professional photo (Unsplash: professional developer portrait)
- 3-4 paragraph biography (AI-generated professional narrative):
  - Who you are
  - Your journey into development
  - Your approach/philosophy
  - What drives you
- Key highlights (3-4 cards):
  - Years of Experience
  - Projects Completed
  - Technologies Mastered
  - Client Satisfaction

**Layout:**
- Two-column layout (image left, text right) on desktop
- Single column on mobile
- Stats cards in grid below

---

### 5.3 Projects/Portfolio Section
**Purpose:** Showcase best work with visual appeal

**Content:**
- Section heading: "Featured Projects"
- 6 project cards (AI-generated project descriptions):
  1. E-Commerce Platform
  2. Task Management App
  3. Real-Time Chat Application
  4. Portfolio CMS
  5. Analytics Dashboard
  6. Mobile-First Web App

**Each Project Card:**
- Project thumbnail (Unsplash: relevant tech/design images)
- Project title
- Brief description (2-3 sentences)
- Tech stack tags (React, Next.js, Node.js, etc.)
- Links: "View Live" + "View Code" (GitHub icon)
- Hover effect: Overlay with full description

**Layout:**
- Masonry grid (3 columns desktop, 2 tablet, 1 mobile)
- Filter buttons: All | Web Apps | Mobile | Full-Stack

---

### 5.4 Skills & Expertise Section
**Purpose:** Display technical proficiency and tools

**Content:**
- Section heading: "Skills & Expertise"
- Skill categories with visual indicators:

**Frontend:**
- React, Next.js, TypeScript, Tailwind CSS, HTML5, CSS3, JavaScript (ES6+)

**Backend:**
- Node.js, Express, Python, Django, REST APIs, GraphQL

**Database:**
- PostgreSQL, MongoDB, MySQL, Redis

**Tools & Others:**
- Git, Docker, AWS, Vercel, Figma, Jest, CI/CD

**Layout:**
- Category cards with icon grids
- Skill bars or circular progress indicators
- Animated on scroll into view

---

### 5.5 Experience/Resume Section
**Purpose:** Professional timeline and achievements

**Content:**
- Section heading: "Experience & Education"
- Timeline layout (AI-generated professional experience):

**Work Experience (3 entries):**
1. Senior Full-Stack Developer (2023-Present)
2. Full-Stack Developer (2021-2023)
3. Junior Developer (2019-2021)

**Education (2 entries):**
1. Bachelor's in Computer Science (2015-2019)
2. Relevant certifications

**Each Entry:**
- Company/Institution name
- Role/Degree title
- Date range
- 3-4 bullet points of achievements/responsibilities
- Company logo (Unsplash: tech company imagery)

**Layout:**
- Vertical timeline with alternating left/right cards (desktop)
- Single column timeline (mobile)
- Download Resume button at bottom

---

### 5.6 Contact Section
**Purpose:** Enable visitors to reach out

**Content:**
- Section heading: "Let's Work Together"
- Subheading: "Have a project in mind? Let's discuss how I can help."
- Contact form:
  - Name (required)
  - Email (required, validated)
  - Subject (required)
  - Message (required, textarea)
  - Submit button with loading state
- Social links (icons):
  - GitHub
  - LinkedIn
  - Twitter
  - Email
- Alternative: Email directly at saad@example.com (placeholder)

**Layout:**
- Centered form with max-width
- Social icons below form
- Success/error message handling

---

## 6. Technical Requirements

### 6.1 Performance
- Lighthouse score: 90+ across all metrics
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Image optimization: WebP/AVIF with lazy loading
- Code splitting and dynamic imports

### 6.2 SEO
- Meta tags: title, description, OG tags
- Structured data (JSON-LD) for Person schema
- Semantic HTML5
- Sitemap.xml and robots.txt
- Canonical URLs

### 6.3 Accessibility
- WCAG 2.1 AA compliance
- Keyboard navigation support
- ARIA labels where needed
- Focus indicators
- Alt text for all images
- Color contrast ratio: 4.5:1 minimum

### 6.4 Responsiveness
- Mobile-first approach
- Fluid typography and spacing
- Touch-friendly targets (min 44x44px)
- Tested on: iOS Safari, Chrome, Firefox, Edge
- Breakpoint testing: 320px, 768px, 1024px, 1920px

### 6.5 Browser Support
- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

---

## 7. Content & Media Strategy

### 7.1 Content Generation
All content will be AI-generated with professional tone:
- Biography and personal narrative
- Project descriptions and case studies
- Skill descriptions
- Work experience details
- Meta descriptions and SEO content

### 7.2 Image Sources (Royalty-Free)
**Unsplash API Collections:**
- Hero background: Abstract gradients, geometric patterns
- About photo: Professional developer portraits
- Project thumbnails: Tech, coding, design imagery
- Experience logos: Tech company aesthetics

**Attribution:**
- Include Unsplash/Pexels attribution in footer
- Add photographer credits in image alt text or data attributes

### 7.3 Icons
- Lucide React for UI icons
- Simple Icons for brand logos (GitHub, LinkedIn, etc.)

---

## 8. Animation & Interactions

### 8.1 Page Load
- Staggered fade-in for hero elements
- Smooth reveal for navigation

### 8.2 Scroll Animations
- Fade-in on scroll for sections
- Parallax effects on hero background
- Progress indicator in header

### 8.3 Hover States
- Button scale and color transitions
- Project card overlays
- Skill card highlights
- Link underline animations

### 8.4 Micro-interactions
- Form input focus states
- Loading spinners
- Success/error notifications
- Smooth scroll behavior

---

## 9. Development Phases

### Phase 1: Setup & Foundation
- [ ] Initialize Next.js project with TypeScript
- [ ] Configure Tailwind CSS
- [ ] Set up project structure
- [ ] Install dependencies (Framer Motion, Lucide, etc.)
- [ ] Configure fonts (Google Fonts)

### Phase 2: Core Layout
- [ ] Create layout components (Header, Footer)
- [ ] Implement navigation with smooth scroll
- [ ] Set up responsive breakpoints
- [ ] Create reusable UI components (Button, Card, etc.)

### Phase 3: Section Implementation
- [ ] Hero section with animations
- [ ] About section with stats
- [ ] Projects section with filtering
- [ ] Skills section with visual indicators
- [ ] Experience timeline
- [ ] Contact form with validation

### Phase 4: Content Integration
- [ ] Generate AI content for all sections
- [ ] Integrate Unsplash API for images
- [ ] Add proper image attribution
- [ ] Optimize images (WebP conversion)

### Phase 5: Polish & Optimization
- [ ] Add animations and transitions
- [ ] Implement dark mode toggle (optional)
- [ ] Performance optimization
- [ ] SEO meta tags and structured data
- [ ] Accessibility audit and fixes

### Phase 6: Testing & Deployment
- [ ] Cross-browser testing
- [ ] Mobile responsiveness testing
- [ ] Lighthouse audit
- [ ] Deploy to Vercel
- [ ] Configure custom domain (if provided)

---

## 10. File Structure

```
saad-amjad-portfolio/
├── public/
│   ├── images/
│   ├── favicon.ico
│   └── resume.pdf (placeholder)
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Navigation.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Experience.tsx
│   │   │   └── Contact.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── Input.tsx
│   │       └── Badge.tsx
│   ├── lib/
│   │   ├── constants.ts
│   │   ├── data.ts
│   │   └── utils.ts
│   └── types/
│       └── index.ts
├── .env.local
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## 11. Environment Variables

```env
# Unsplash API (for royalty-free images)
NEXT_PUBLIC_UNSPLASH_ACCESS_KEY=your_key_here

# Contact Form (optional - EmailJS or similar)
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key

# Analytics (optional)
NEXT_PUBLIC_GA_MEASUREMENT_ID=your_ga_id
```

---

## 12. Success Criteria

### 12.1 Functional Requirements
- ✅ All sections render correctly on all devices
- ✅ Navigation smooth scrolls to sections
- ✅ Contact form validates and submits
- ✅ Project filtering works
- ✅ All links and buttons functional
- ✅ Images load with proper attribution

### 12.2 Non-Functional Requirements
- ✅ Lighthouse Performance: 90+
- ✅ Lighthouse Accessibility: 95+
- ✅ Lighthouse Best Practices: 95+
- ✅ Lighthouse SEO: 100
- ✅ Mobile responsive: 320px - 2560px
- ✅ Load time: < 3 seconds on 3G

### 12.3 Design Requirements
- ✅ Consistent spacing and typography
- ✅ Smooth animations without jank
- ✅ Professional, modern aesthetic
- ✅ Clear visual hierarchy
- ✅ Accessible color contrast

---

## 13. Future Enhancements (Post-MVP)

- Blog section with MDX support
- Dark/Light mode toggle
- Testimonials section
- Case study deep-dives
- Interactive resume timeline
- Project search functionality
- Multi-language support
- CMS integration (Sanity/Contentful)

---

## 14. Notes & Assumptions

1. **Content:** All text content will be professionally generated by AI based on typical portfolio best practices
2. **Images:** All images sourced from Unsplash/Pexels with proper attribution in footer
3. **Contact Form:** Will use client-side validation; backend integration (EmailJS) optional for MVP
4. **Resume:** Placeholder PDF will be included; user can replace with actual resume
5. **Social Links:** Placeholder links provided; user updates with actual profiles
6. **Domain:** Will deploy to Vercel subdomain initially; custom domain can be added later
7. **Analytics:** Google Analytics integration optional; can be added post-launch

---

## 15. Compliance & Legal

### 15.1 Image Licensing
- All images from Unsplash API (free license, attribution optional but included)
- All images from Pexels API (free license, attribution optional but included)
- Attribution included in footer: "Photos by [Photographer] on Unsplash/Pexels"

### 15.2 Copyright
- Code: MIT License (or as specified by owner)
- Content: © 2026 Saad Amjad. All rights reserved.

### 15.3 Privacy
- No cookies or tracking without consent
- Contact form data not stored (sent via email service)
- Privacy policy page (optional, recommended if using analytics)

---

**Specification Status:** ✅ Ready for Implementation
**Approved By:** Saad Amjad
**Implementation Start Date:** 2026-03-08
**Estimated Completion:** 5-7 days (full implementation with all phases)

---

*This specification follows the SDD methodology as defined in the Project Constitution (CLAUDE.md). All implementation must adhere to the quality gates and governance rules outlined in the constitution.*
