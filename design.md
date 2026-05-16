# FlowBoard — Design System

---

# Design Philosophy

FlowBoard should feel:

- quiet
- intentional
- tactile
- intelligent
- structured
- editorial
- premium without looking luxurious
- technical without looking cyberpunk

The UI should reduce cognitive fatigue.

Avoid:
- neon gradients
- glowing shadows
- oversaturated colors
- glassmorphism everywhere
- excessive blur
- loud contrast
- generic Tailwind aesthetics

The experience should resemble:
- a focused workspace
- a modern developer tool
- a thoughtfully crafted desktop app

---

# Visual Direction

## Primary Inspiration

- Linear
- Raycast
- Cron
- Notion Calendar
- Vercel Dashboard
- Obsidian
- GitHub Projects

---

# Core UI Principles

## 1. Dense but breathable

The interface should contain meaningful information density while preserving whitespace.

Avoid:
- oversized padding everywhere
- giant cards
- excessive empty space

Use:
- compact layouts
- structured alignment
- subtle spacing hierarchy

---

## 2. Soft contrast

Do NOT use pure black or pure white.

Avoid:
- #000000
- #FFFFFF

Use softened contrast for long usability.

---

## 3. Color should guide attention

Only interactive or important elements should use accent colors.

Most of the interface should remain neutral.

Accent color = attention system.

---

# Color System

## Background Layers

### App Background

```css
#0D0F12

Sidebar
#111317

Slightly elevated from background.

Surface
#161A20

Used for:

cards
modals
dropdowns
Elevated Surface
#1B2129

Used for:

hovered cards
active panels
selected task
Border System
Default Border
rgba(255,255,255,0.06)
Strong Border
rgba(255,255,255,0.12)

Used sparingly.

Typography Colors
Primary Text
#E6EAF0

Soft off-white.

Secondary Text
#98A2B3

Muted cool gray.

Tertiary Text
#667085

For metadata only.

Accent System
Main Accent
#C47E4F

A muted burnt amber.

Why?

mature
uncommon
tactile
warm against dark UI
feels handcrafted

Avoids generic:

blue SaaS look
purple AI look
Accent Hover
#D69263
Accent Active
#B46E3F
Semantic Colors
Success
#4C9A72

Muted green.

Warning
#C7A252

Dusty amber.

Danger
#C16767

Muted desaturated red.

Column Identity Colors

Each Kanban column should have subtle identity.

Todo
#7B8794

Neutral cool gray.

In Progress
#C47E4F

Warm amber.

Done
#4C9A72

Muted green.

Gradients

Gradients should be nearly invisible.

Main Accent Gradient
linear-gradient(
  180deg,
  rgba(196,126,79,0.12),
  rgba(196,126,79,0.03)
)

Used only:

active sidebar item
selected board
subtle overlays

Never use giant hero gradients.

Typography
Font Stack
Primary
Inter
Secondary (Optional)
"IBM Plex Sans"

For:

labels
metadata
technical UI
Typography Scale
Heading XL
32px
font-weight: 650
letter-spacing: -0.04em
Heading Large
24px
font-weight: 620
Body
14px
line-height: 1.6
font-weight: 450
Metadata
12px
font-weight: 500
letter-spacing: 0.02em
Layout System
Sidebar Width
260px

Fixed desktop sidebar.

Navbar Height
56px

Compact.
Do not make giant navbars.

Spacing System

Use 4px grid.

Scale
4
8
12
16
24
32
40
48

Avoid random spacing values.

Card Design
Task Card
background: #161A20;
border: 1px solid rgba(255,255,255,0.06);
border-radius: 14px;
Card Hover
background: #1B2129;
transform: translateY(-1px);
transition: 180ms ease;

Hover should feel:

physical
subtle
responsive

NOT animated like a marketing site.

Shadows

Avoid dramatic shadows.

Default Shadow
0 1px 2px rgba(0,0,0,0.24)
Floating Shadow
0 8px 24px rgba(0,0,0,0.28)

Use only for:

modals
dropdowns
Motion Design
Motion Philosophy

Fast.
Soft.
Functional.

Avoid:

bouncy animations
long easing
flashy transitions
Timing System
Fast
120ms

Hover states.

Medium
180ms

Cards/modals.

Slow
240ms

Page transitions.

Recommended Easing
cubic-bezier(0.2, 0.8, 0.2, 1)
Interaction Design
Hover States

Hover should:

slightly elevate
brighten border
subtly change surface

Never:

scale aggressively
glow
blur
Drag & Drop UX

When dragging task:

rotate(1deg)
scale(1.02)

Add:

subtle shadow
reduced opacity background

Should feel tactile.

Sidebar UX

Sidebar should:

remain stable
not animate heavily
preserve orientation

Active item:

left accent bar
slightly brighter surface
muted accent tint
Kanban Layout
Column Width
320px
Column Gap
16px
Board Padding
24px
Empty States

Empty states should feel:

calm
useful
intentional

Add:

simple icon
single sentence
muted button

Avoid:

giant illustrations
cartoon graphics
Modal Design
Modal Width
560px
Modal Style
background: #161A20;
border-radius: 18px;
border: 1px solid rgba(255,255,255,0.08);
Mobile Experience

Mobile should feel like:

compact productivity tool
not squeezed desktop app
Mobile Adjustments
Sidebar

Convert to:

slide drawer
Columns

Use:

horizontal swipe
Task Modal

Fullscreen on mobile.

UI Texture

Add subtle:

grain
depth
layered surfaces

VERY subtle.

Optional:

background-image:
radial-gradient(
  rgba(255,255,255,0.015) 1px,
  transparent 1px
);
Accessibility

Minimum contrast ratio:

WCAG AA

Always visible:

focus states
keyboard navigation
Iconography

Use:

Lucide Icons

Avoid:

filled icons
cartoon icons
neon icons
Scrollbar Styling

Minimal.

width: 8px;

Thumb:

rgba(255,255,255,0.08)

Hover:

rgba(255,255,255,0.14)