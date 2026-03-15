# Architecture Diagram

## High Level Component Architecture

```text
App
│
├── MainLayout
│    │
│    ├── Header
│    │     ├── Logo
│    │     ├── Navbar
│    │     │     ├── NavItem
│    │     │     ├── MegaMenu
│    │     │     │     ├── MenuColumn
│    │     │     │     ├── MenuLinks
│    │     │     │     ├── MenuImage
│    │
│    ├── HeroSection
│    │     ├── HeroSlider
│    │     │     ├── Slide
│    │     │     ├── Pagination
│    │     │     ├── Navigation
│    │
│    ├── ContentSection
│    │     ├── ContentText
│    │     ├── ContentImage
│    │     ├── StatsGrid
│    │     │     ├── StatCard
│    │     │     │     ├── Icon
│    │     │     │     ├── Number
│    │     │     │     ├── Label
│    │
│    ├── CenterSliderSection
│    │     ├── CenterSlider
│    │     │     ├── SlideCard
│    │     │     ├── ArrowLeft
│    │     │     ├── ArrowRight
│    │
│    └── Footer
│          ├── FooterText
│
├── Context Layer
│    ├── MenuContext
│    ├── ThemeContext
│
├── Data Layer
│    ├── menuData.js
│    ├── heroSlides.js
│    ├── statsData.js
│    ├── centerSlides.js
│
├── Hooks Layer
│    ├── useMediaQuery
│    ├── useSlider
│    ├── useOutsideClick
│
├── Utils Layer
│    ├── constants
│    ├── helpers
│
└── Assets
     ├── Images
     ├── Icons
```

---

# Data Flow Architecture

The application follows a unidirectional data flow:

```text
Local JSON Data
        │
        ▼

Data Layer (data/*.js)
        │
        ▼

Sections / Components
        │
        ▼

Reusable UI Components
        │
        ▼

Rendered UI
```

---

# State Management Flow

Context API used for lightweight global state:

```text
MenuContext
│
├── openMenu state
├── setOpenMenu

ThemeContext
│
├── theme
├── toggleTheme

Slider State
│
├── activeSlide
├── navigation handlers
```

---

# Responsive Layout Strategy

Layout adapts using breakpoint driven rendering:

```text
Desktop
3 Column Layout
(Text | Image | Stats)

Tablet
2 Column Layout
(Text | Image)
(Stats below)

Mobile
Single Column
(Stacked layout)
```

---

# Component Reusability Strategy

Reusable UI building blocks:

```text
Container
Button
Card
Section Wrapper
Slider Controls
Stat Card
```

This allows easy extension if more pages are added.

---

# Performance Considerations

Architecture supports:

Component memoization
Lazy rendering
Data driven UI
Minimal re-renders

Future scalability:

API integration possible
CMS integration possible
Multiple pages support
Theme system ready

---

# Future Scalable Architecture (if extended)

If expanded into a full product:

```text
Pages
│
├── Home
├── About
├── Services
├── Contact

API Layer
│
├── services/api.js

Global Store
│
├── Redux / Zustand

Design System
│
├── UI library
```

---

# Architecture Summary

The architecture follows:

Component Driven Development
Separation of Concerns
Data Driven Rendering
Reusable UI Patterns
Scalable Folder Structure
Performance First Design

This approach ensures the implementation remains maintainable and extensible.
