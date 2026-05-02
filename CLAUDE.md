# Rudder - Project Guidelines

## Project Overview
Rudder is an "anti-productivity" app designed specifically for ADHD brains. It fights task paralysis by showing only one task at a time (OTAT), using AI to unstick frozen users, and automatically moving ignored tasks to a "Graveyard" to remove guilt and shame. 

## Tech Stack
- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **Animations & Interactions:** Framer Motion
- **Icons:** Lucide React
- **UI Libraries:** Aceternity UI, custom implementations

## Design System & Brand Palette
- **Cream (Warm Background):** `#FFF8F0` - Therapeutic, calming base for light mode.
- **Charcoal (Text/Dark UI):** `#2D2A26` - High contrast text and premium dark mode sections.
- **Terracotta (Primary CTA/Reward):** `#D4845A` - "Done" buttons, highlights, dopamine-inducing elements.
- **Sage Green (Secondary/Forgiving):** `#8BAB8D` - "Skip" buttons, calming accents, shame-free actions.
- **Gentle Red:** `#C75C5C`
- **Celebration Gold:** `#E8B84B`

## UI/UX & ADHD Design Principles
- **Cognitive Ease:** No text walls. Keep typography large, scannable, and highly legible.
- **Premium SaaS Depth:** Emulate the architecture of Linear.app and Vercel. Use Framer Motion `useScroll` for sticky overlapping parallax transitions. Avoid abrupt layout changes.
- **Rewarding Micro-interactions:** Build particle-based floating feedback (e.g., "✨ Nice!" or "🍃 Let it go") to provide instant dopamine without breaking the layout.
- **Physical Feel:** Use proper z-index and scale adjustments (e.g., `scale: 1 - index * 0.05`) to create realistic card stacks and deck-shuffling physics, rather than basic sliders.

## Coding Conventions
- Write clean, strictly typed TypeScript.
- Utilize Tailwind's arbitrary values (e.g., `bg-[#FFF8F0]`) heavily for brand colors if not defined in `tailwind.config.ts`.
- When using Framer Motion, prefer `AnimatePresence` for unmounting elements and use `layout` props to ensure smooth reflows.