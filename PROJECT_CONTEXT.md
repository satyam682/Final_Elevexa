# Elevexa Project Context & Development Memory

> **Purpose**: This document stores the complete technical context, design choices, feature history, and exact user requirement trajectory for the **Elevexa** web application. If a session resets or context needs to be restored in a new chat, reading or uploading this file will immediately restore 100% context.

---

## 1. Executive Summary & Tech Stack

- **Project Name**: Elevexa
- **Domain**: Next-Generation Agency for Autonomous AI Agents, Custom Web Engineering & Enterprise Hyper-Automation.
- **Tech Stack**: React (Vite), JavaScript (ES6+), Vanilla CSS3 (Custom Design Tokens, Keyframes, 3D Transforms), Lucide Icons, SVG.
- **Root Directory**: `c:\Users\rajen\Desktop\Elevexa`
- **Main Files**:
  - `src/App.jsx` – Main application layout and component sequence.
  - `src/index.css` – Complete design system, animations, responsive rules.
  - `src/components/FooterSection.jsx` – Footer links, 3D Glass CTA & Giant Silver Shine Typography.
  - `src/components/TeamSection.jsx` – Board of Directors section with interactive torch-reveal background & fullscreen modal.
  - `src/components/VerticalBarCurtain.jsx` – Reusable scroll-driven vertical bar curtain transition.
  - `public/Satyam.png`, `public/Harshil.png` – Founder profile portraits.

---

## 2. Implemented Features & Design Trajectory

### Feature 1: LlamaIndex-Style Giant Footer Outline Typography with Animated Silver Shine
- **User Requirement**: Add giant text `"Elevexa"` spanning across the footer on dark `#000000` background with an animated silver metallic shine sweep passing over the text.
- **Key Implementation Details**:
  - Replaced standard HTML stroke (which produced ugly inner glyph self-intersections on `e`, `v`, `x`) with pure vector SVG `<svg viewBox="0 0 1000 180" className="footer-giant-svg">`.
  - SVG `<linearGradient id="silverShineGrad">` with animated `<animate attributeName="offset">` stops sweeping glowing white/silver specular highlights across thin outline vector text (`font-weight: 300`, `stroke: url(#silverShineGrad)`, `stroke-width: 1.8px`, `stroke-linejoin: round`).
  - Spans full width edge-to-edge across the footer container.

### Feature 2: 3D Isometric Floating Glass Plates CTA Section
- **User Requirement**: Upgrade the Call-To-Action banner above the footer links matching reference video showing floating isometric stacked plates over a tech dot grid.
- **Key Implementation Details**:
  - 3-column layout inside `.cta-banner-card` in `FooterSection.jsx`:
    - **Left**: Badge & Headline (`Upgrade Your AI & Web Operations Today`).
    - **Center**: 3D Isometric Floating Glass Stack (`.cta-3d-stack` with 6 layered glassmorphism plates offset in Z-space from `0px` to `130px`, tilted at `rotateX(55deg) rotateZ(-36deg)`).
    - **Right**: Description & Action Buttons (`Book Free Discovery Call`, `AI Simulator`).
  - High-tech dot matrix grid background (`.cta-dot-grid`) with electric blue, magenta, and violet ambient radial aurora glows (`.cta-glow-aurora`).

### Feature 3: Scroll-Driven Vertical Bar Curtain Transitions (LlamaParse Style)
- **User Requirement**: Create a scroll-driven curtain reveal transition with vertical gradient bars forming a parabolic arch/pyramid curve that animates on scroll.
- **Key Implementation Details**:
  - Built `VerticalBarCurtain.jsx` component rendering 26 vertical bar columns.
  - Tracks viewport scroll position via `requestAnimationFrame` and calculates relative scroll progress (`0` to `1`).
  - Applies parabolic arch formula `archDelay = Math.pow(normDist, 1.8) * 0.35` so center bars trigger first and outer bars cascade down.
  - Placed in 2 locations in `App.jsx`:
    1. Between Hero Section & Services Section (`variant="hero"` with cyan/blue/violet gradient).
    2. Above Footer CTA Section (`variant="footer"` with silver/pink/purple gradient).

### Feature 4: Board of Directors / Team Section (Reference Design & Interactive Features)
- **User Requirement**: Add a Board of Directors team section featuring two founders, custom curved arch leaf card shapes, white grid background, interactive flashlight reveal watermark, and popup modal.
- **Team Members**:
  1. **Satyam Kadavla**
     - Role: `Founder & Product Lead`
     - Past / Executive Role Tag: `Head of Data Analytics & QC @ OnBase`
     - Stats: `15+ Successful Projects`, `40+ Automations Built`
     - LinkedIn: `https://www.linkedin.com/in/satyam-ai-automation`
     - Email: `satyamkadavla19@gmail.com`
     - Photo: `public/Satyam.png`
  2. **Harshil Panchal**
     - Role: `Founder & Client Success Management Lead`
     - Past / Executive Role Tag: `Enterprise Client Success & Account Strategy`
     - Stats: `99.4% Client Retention`, `50+ Accounts Managed`
     - LinkedIn: `https://www.linkedin.com/in/harshilpanchal07/`
     - Email: `harshil@elevexa.com`
     - Photo: `public/Harshil.png`

- **Visual & Interactive Mechanics**:
  - **Section Backdrop**: Clean white background (`#ffffff`) with 36px high-tech grid pattern (`.directors-grid-bg`) and subtle ambient crimson/purple radial glow (`.directors-ambient-glow`). Compact vertical padding (`60px 20px 70px 20px`).
  - **Card Design**: Top-left curved arch leaf shape (`border-radius: 56px 12px 0 0`), crimson red backdrop (`#e11d48`), vertical rotated watermark text `"ELEVEXA"` on `z-index: 3` with `-webkit-text-stroke: 1.2px rgba(255, 255, 255, 0.85)` for maximum visibility on both photos.
  - **Interactive Cursor Flashlight Torch Reveal**:
    - Giant watermark text `"ELEVEXA"` (`.directors-giant-bg-text`) spanning across the section backdrop is **100% HIDDEN by default** (`opacity: 0`).
    - Tracks mouse coordinates `(x, y)` on section hover.
    - ONLY reveals under mouse cursor radius using `maskImage: radial-gradient(220px circle at ${mousePos.x}px ${mousePos.y}px, black 0%, transparent 100%)`.
    - Automatically hides completely when cursor leaves the section.
  - **Interactive Fullscreen Profile Popup Modal**:
    - Clicking any card opens modal (`team-modal-card`) matching `ETHOS Design` reference image.
    - Crimson red sparkle SVG icon matching user image.
    - Red curved dotted arrow pointing toward portrait.
    - Experience tag, bio text, key achievement metrics grid, and LinkedIn/Email action buttons.
    - Right side canvas: Concentric crimson orbital vector rings SVG (`.orbital-rings-svg`), solid crimson circle backdrop, and top rounded arch cutout photo (`border-radius: 140px 140px 0 0`).
    - **100% Mobile Responsive Overhaul**:
      - Close `(X)` button styled with `position: sticky; top: 12px; right: 12px; z-index: 100; background: #ffffff; color: #111111; box-shadow: 0 4px 16px rgba(0,0,0,0.3)` so it is **ALWAYS 100% VISIBLE & EASY TO TAP** on mobile screens.
      - Modal overlay set to `align-items: flex-start; overflow-y: auto;` with dynamic `max-height: calc(100vh - 24px)` so content never gets cut off off-screen.
      - Portrait photo cleanly ordered at the top (`order: -1`) on mobile screens for a polished mobile app layout.
    - Closes via `X` button, backdrop click, or `ESC` key.

### Feature 6: Removal of ROI Calculator Section
- **User Requirement**: Remove the `RoiCalculator` component completely from the main landing page.
- **Key Implementation Details**:
  - `src/App.jsx`: Removed `RoiCalculator` import and component instance from the main stack.

### Feature 7: Harshil Photo Dark Background Cutout
- **User Requirement**: Remove the dark studio background box from Harshil's photo (`public/Harshil.png`) so it becomes a clean transparent PNG cutout matching Satyam's photo and blending smoothly over the crimson red backdrop circle.
- **Key Implementation Details**:
  - Processed `public/Harshil.png` with background cutout script to make dark studio pixels transparent. Now both Satyam and Harshil portraits blend seamlessly over the crimson backdrop circle.

### Feature 8: Automatic Infinite Horizontal Slider for Testimonials
- **User Requirement**: Replace static testimonial cards grid with an automatic infinite smooth horizontal slider carousel.
- **Key Implementation Details**:
  - `src/components/TestimonialsSection.jsx`: Rendered duplicated testimonials track (`[...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS]`).
  - `src/index.css`: Implemented smooth GPU-accelerated marquee slider (`@keyframes testimonialInfiniteScroll 26s linear infinite`) with edge gradient fade masks and hover-to-pause functionality.

---

## 3. Application Component Stack Order (`App.jsx`)

```jsx
<div className="main-app-wrapper">
  <NavigationMenu />
  <ContactModal />
  
  {/* HERO SECTION */}
  <HeroContainer />

  {/* Hero to Services Scroll Curtain Transition */}
  <VerticalBarCurtain variant="hero" barCount={26} />

  {/* CORE AGENCY SECTIONS */}
  <ServicesSection />
  <AgentSimulator />
  <RoiCalculator />
  <ProcessSection />
  <CaseStudies />
  <TestimonialsSection />
  
  {/* BOARD OF DIRECTORS TEAM SECTION */}
  <TeamSection />
  
  <FaqSection />

  {/* Scroll Curtain Transition into Footer CTA Section */}
  <VerticalBarCurtain variant="footer" barCount={26} />

  <FooterSection />
</div>
```

---

## 4. Maintenance & Continuation Protocol

When starting a new session or extending this project:
1. **Check build integrity**: Run `npm run build` to verify no broken exports or CSS rules.
2. **Preserve existing aesthetics**: Maintain dark mode obsidian gradients, glassmorphism, crimson accents, and 60fps GPU animations.
3. **Updating Team Section**: To add new board members, append objects to `teamMembers` array in `src/components/TeamSection.jsx` and add cutout images to `public/`.
4. **Syncing Context**: Whenever new major sections or add-ons are created, append the details to this `PROJECT_CONTEXT.md` file.

*Last Updated: August 07, 2026*
