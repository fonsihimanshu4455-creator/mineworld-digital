# MineWorld Digital

Performance-first digital marketing agency website. Built for the Dubai launch with operations across India.

**Core:** Ads (Meta, Google, YouTube, TikTok, LinkedIn)
**Supporting:** Video editing, creative design, social media, lead generation, SEO.
**Industries:** Real Estate, Clinics & Healthcare, Production Houses, E-commerce & D2C, Restaurants, Education.

## Stack

- React 18
- Vite 5
- Plain CSS (no framework) — custom Dubai-premium dark theme with gold + accent palette

## Getting started

```bash
npm install
npm run dev      # start local dev server
npm run build    # production build
npm run preview  # preview the production build
```

The dev server runs on http://localhost:5173 by default.

## Project layout

```
src/
  App.jsx                — page composition
  main.jsx               — React entry
  styles/global.css      — all styling (theme + components)
  components/
    Navbar.jsx
    Hero.jsx
    Stats.jsx
    Services.jsx
    Industries.jsx
    Process.jsx
    CaseStudies.jsx
    WhyUs.jsx
    Testimonials.jsx
    Contact.jsx
    Footer.jsx
```

## Content to replace before launch

- Contact phone numbers & email in `Contact.jsx` and `Footer.jsx`
- Case study numbers in `CaseStudies.jsx`
- Testimonial names/quotes in `Testimonials.jsx`
- Real office address in `Contact.jsx`
- Replace form submit handler in `Contact.jsx` with your CRM / email API

## Branch

Feature branch: `claude/digital-marketing-ads-platform-Ktm8B`
