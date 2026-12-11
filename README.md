# VitaMove Physiotherapy & Rehabilitation Center

A modern, responsive frontend web application for **VitaMove Physiotherapy & Rehabilitation Center**, built with React, TypeScript, Tailwind CSS, GSAP, Lenis, and Zustand.

## How to Start

1. **Install dependencies**
   ```powershell
   vp install
   ```
2. **Start the development server**
   ```powershell
   vp run dev
   ```
3. **Format, lint, type-check, and build for production**
   ```powershell
   vp check --fix
   vp run build
   ```

## File Structure

```text
src/
├── components/
│   ├── contact/
│   │   ├── ContactForm.tsx        # Validated appointment & enquiry form
│   │   └── ContactInfo.tsx        # Clinic address, hours, and social links
│   ├── sections/
│   │   ├── HeroSection.tsx        # Full-viewport hero with dissolve-clear search & links
│   │   └── TestimonialsSection.tsx# Horizontal marquee patient testimonials
│   ├── ui/
│   │   ├── AnimatedSearchContainer.tsx # Elevated hero search wrapper
│   │   ├── BackgroundBeams.tsx    # Subtle architectural dot-grid background
│   │   ├── CardSpotlight.tsx      # Double-bezel interactive spotlight card
│   │   ├── PageTransition.tsx     # GSAP route transition wrapper
│   │   └── StreamingText.tsx      # Word-by-word hero heading reveal
│   ├── Footer.tsx                 # Global footer (light/dark adaptive)
│   ├── Navbar.tsx                 # Sticky header with theme toggle & search (About/Contact)
│   ├── SectionHeader.tsx          # Reusable section header
│   ├── ServiceCard.tsx            # Reusable service card for Bento & list views
│   └── TeamCard.tsx               # Reusable physiotherapist profile card
├── data/
│   └── clinicData.ts              # Centralized clinic info, services, team & reviews
├── lib/transitions/               # UI generation runtime & styles
├── pages/
│   ├── HomePage.tsx               # Hero, 4-block Bento services, testimonials
│   ├── AboutPage.tsx              # Concise Bento overview & clinical team
│   └── ContactPage.tsx            # Contact form & clinic details
├── store/
│   └── useAppStore.ts             # Zustand store (theme & mobile menu state)
├── types/
│   └── index.ts                   # Centralized TypeScript interfaces
├── App.tsx                        # Router, Lenis smooth scroll & theme sync
├── index.css                      # Tailwind v4 setup & global scrollbar rules
└── main.tsx                       # Application entry point
```

## Content Overview

- **Home (`/`)**: Full-viewport hero with streaming headline, interactive section search bar, clickable quick-link badges, a 4-block Services Bento grid, and an animated patient testimonials marquee.
- **About Us (`/about`)**: Concise Bento grid covering clinic background, mission & vision, why choose VitaMove, specializations & facilities, and the clinical team profiles.
- **Contact Us (`/contact`)**: Validated appointment/enquiry form with dropdown selection, clinic address, phone, email, opening hours, and social media links.
