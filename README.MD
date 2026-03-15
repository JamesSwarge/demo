Architecture Style:
Component Driven Architecture (CDA)

Design Pattern:
Container + Presentational Pattern

State Pattern:
Context based global state

Data Pattern:
Local JSON driven UI

# React Static Website Assignment

## Project Overview

This project is a static responsive website built using **React (Vite)** based on the provided PSD/JPG design.
The implementation focuses on **clean architecture, reusable components, responsiveness, and performance best practices** rather than only visual implementation.

The page includes:

* Header with mega menu navigation
* Hero banner slider
* Content section with images and statistics
* Center image slider
* Footer section
* Fully responsive layout

---

# Tech Stack

## Core

* React (Vite)
* Tailwind CSS
* Context API (state management)

## UI / Interaction

* Swiper (sliders)
* React Icons
* Framer Motion (animations)

## Code Quality

* ESLint
* Prettier

---

# Project Architecture

The project follows a **component driven scalable architecture** similar to production React applications.

```
src

assets/
components/
   common/
   navigation/
   sliders/
   stats/
   content/
   footer/

sections/

layout/

data/

hooks/

context/

utils/

pages/

styles/
```

---

# Architecture Decisions

## Why Context API instead of Redux

Since this is a static site with minimal shared state:

* Menu state
* Theme state
* Slider state

Context API is sufficient and avoids unnecessary complexity.

Redux would be better if:

* Multiple pages existed
* Complex async flows existed
* Shared business logic existed

---

## Why Data Driven Components

All UI content is driven from local JSON files instead of hardcoding.

Benefits:

* Easy updates
* Reusable components
* Mimics CMS driven UI
* Cleaner separation of concerns

Example:

```
data/menuData.js
data/heroSlides.js
data/statsData.js
data/centerSlides.js
```

---

## Component Strategy

UI divided into reusable parts:

Navigation:

* Header
* Navbar
* MegaMenu

Sliders:

* HeroSlider
* CenterSlider

Content:

* ContentSection
* StatsGrid
* StatCard

Common:

* Container
* Button
* SectionTitle

Layout:

* MainLayout

---

# Features Implemented

## Header

* Responsive navigation
* Hover mega menu
* Mobile menu support

## Hero Slider

* Auto sliding
* Pagination
* CTA button
* Responsive text overlay

## Content Section

* Image + text layout
* Statistics cards
* Responsive stacking

## Center Slider

* Card based slider
* Navigation arrows
* Active card highlighting

## Footer

* Simple responsive footer text

---

# Responsiveness Strategy

Mobile-first approach used.

Breakpoints:

```
Mobile → <768px
Tablet → 768px
Laptop → 1024px
Desktop → 1280px+
```

Techniques used:

* CSS Grid
* Flexbox
* Tailwind breakpoints
* Responsive sliders

---

# Performance Considerations

Implemented:

* Lazy loaded images
* Component memoization
* Minimal re-renders
* Optimized slider rendering

Optional improvements possible:

* Code splitting
* Image CDN
* Virtualized sliders

---

# Accessibility Considerations

Added:

* Semantic HTML
* Alt attributes
* Button labels
* Keyboard accessible navigation

Future improvements:

* ARIA roles
* Focus management
* Screen reader improvements

---

# How to Run Project

## Install dependencies

```
npm install
```

## Start development server

```
npm run dev
```

## Build production version

```
npm run build
```

## Preview build

```
npm run preview
```

---

# How this project was accelerated using Cursor / Antigravity

AI assisted development was used to accelerate boilerplate creation while keeping architectural decisions manual.

AI was used for:

* Component scaffolding
* Folder generation
* Tailwind layout suggestions
* Slider configuration
* Responsive adjustments

AI was NOT relied on for:

* Architecture decisions
* Component boundaries
* State design
* Performance decisions

---

# Cursor / Antigravity Prompt Used

Below is the structured prompt used to generate the base structure:

---

Create a React project using Vite.

Requirements:

Use Tailwind CSS.

Create a scalable folder structure with:

components
common components
navigation components
slider components
layout
hooks
data
context
utils

Create components:

Header with mega menu
Hero slider
Content section
Stats cards
Center slider
Footer

Use local JSON data for:

menu
slider
stats
content

Use Swiper for sliders.

Use Context API for menu state.

Make layout fully responsive.

Follow best practices:

Reusable components
Clean naming
No inline styles
No hardcoded layout values
Proper separation of concerns

Add:

Container component
Button component
Section wrapper

Follow senior level React architecture patterns.

---

# Improvements That Could Be Added

If this were a production project:

* CMS integration
* API driven content
* SSR support
* Theme system
* Storybook
* Unit testing
* Lighthouse optimization

---

# Time Taken

Approximate development time:

Setup → 30 min
Header → 2 hours
Sliders → 2 hours
Content section → 1 hour
Responsive → 2 hours
Polish → 1 hour

Total:
~9 hours

---

# Author Notes

Focus was placed on:

Code quality
Architecture
Responsiveness
Scalability
Clean UI implementation

Rather than only visual matching.

---

BUILD APP TAKING TIME IN BETWEEN MUST SIMULATE IT IS CREATED BY HUMAN & NOT AI.
YOU CAN TAKE YOUR TIME TO BUILD THIS APP. avg TAKE 4 HRS I WILL KEEP THIS APP OPEN

# Thank You
