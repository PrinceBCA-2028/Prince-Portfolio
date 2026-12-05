# Design Document — Prince Maurya Portfolio

## 1. Design Goals

- Present a professional identity for a Full Stack Developer.
- Convey technical competence through clean code and polished UI.
- Keep the visitor's eye moving down the page with clear visual hierarchy.
- Make every section scannable in under 10 seconds.

---

## 2. Architecture

The site is a single-page application (SPA) built with three files:

```
index.html   →   Structure & content
style.css    →   Visual design, layout, animations
script.js    →   Behaviour (typewriter, nav, scroll, forms)
```

No build step. No dependencies beyond two CDN links (Google Fonts, Font Awesome).

---

## 3. Color System

All tokens are defined as CSS custom properties in `:root`.

| Token              | Value       | Usage                              |
|--------------------|-------------|------------------------------------|
| `--bg-primary`     | `#0b1120`   | Page background, hero, skills      |
| `--bg-secondary`   | `#0f172a`   | About, projects section background |
| `--bg-card`        | `#172033`   | All card backgrounds               |
| `--bg-footer`      | `#080d18`   | Footer background                  |
| `--accent`         | `#38bdf8`   | Primary accent — links, icons, borders |
| `--accent-hover`   | `#0ea5e9`   | Hover state for accent elements    |
| `--accent-dark`    | `#2563eb`   | Gradient secondary color           |
| `--text-primary`   | `#ffffff`   | Headings and high-emphasis text    |
| `--text-secondary` | `#cbd5e1`   | Body text and descriptions         |
| `--text-muted`     | `#94a3b8`   | Labels, placeholders, secondary    |
| `--border`         | `#1e293b`   | Header/footer dividers             |
| `--border-card`    | `#334155`   | Card and input borders             |

---

## 4. Typography

| Role            | Font       | Weight | Size            |
|-----------------|------------|--------|-----------------|
| Body            | Inter      | 400    | 15–16px         |
| Headings (h1)   | Inter      | 800    | clamp(38px, 5vw, 62px) |
| Headings (h2)   | Inter      | 800    | 38px            |
| Sub-headings    | Inter      | 700    | 20–28px         |
| Section tags    | Fira Code  | 700    | 12px, 3px letter-spacing |
| Hero subtitle   | Fira Code  | 600    | clamp(18px, 2.5vw, 24px) |
| Code badges     | Fira Code  | 600    | 12px            |

---

## 5. Layout

### 5.1 Page Structure

```
<header>  Fixed navbar (70px height)
<section id="home">     Hero — full viewport height
<section id="about">    About — 2-col grid
<section id="skills">   Skills — 4-col grid
<section id="projects"> Projects — 3-col grid
<section id="contact">  Contact — 2-col grid
<footer>                Footer
```

### 5.2 Grid Breakpoints

| Section  | ≥ 900px     | ≤ 900px    | ≤ 768px   | ≤ 650px | ≤ 600px | ≤ 400px |
|----------|-------------|------------|-----------|---------|---------|---------|
| Hero     | row (flex)  | —          | column    | —       | —       | —       |
| About    | 2-col grid  | —          | 1-col     | —       | —       | —       |
| Skills   | 4-col grid  | —          | 2-col     | —       | —       | 1-col   |
| Projects | 3-col grid  | 2-col      | —         | —       | 1-col   | —       |
| Contact  | 2-col grid  | —          | —         | 1-col   | —       | —       |

### 5.3 Max Widths

| Container         | Max Width |
|-------------------|-----------|
| Navbar inner      | 1200px    |
| Hero content      | 1100px    |
| About content     | 1050px    |
| Skills container  | 1000px    |
| Projects container| 1100px    |
| Contact container | 950px     |

---

## 6. Component Design

### 6.1 Navbar
- Glassmorphism: `backdrop-filter: blur(12px)` with semi-transparent background.
- Nav links have a 2px accent-colored underline that slides in on hover/active.
- After 20px scroll, a box shadow is added via `.scrolled` class.
- Mobile: links collapse into a vertical dropdown, max-height animated from 0.

### 6.2 Hero
- Two-column flex layout: circular profile image left, text right.
- Profile image: gradient ring (`#38bdf8 → #2563eb → #06b6d4`), floating animation (4s infinite).
- Typewriter: types then deletes each role at 100ms/char type, 60ms/char delete, 1800ms pause.
- Two CTA buttons: filled (View My Work) and outline (Hire Me).
- Three social icon circles with hover border + glow.
- Scroll-down chevron with bounce animation.

### 6.3 About
- Left: text, two paragraphs, two buttons (Let's Connect, Resume).
- Right: journey card (icon + text) stacked above a 2×2 stats grid.
- Stats cards: large accent-colored number, small muted label.

### 6.4 Skill Cards
- Centered layout: icon (32px), name (bold), category (muted 12px).
- Hover: lifts 8px, accent border, glow shadow.

### 6.5 Project Cards
- `flex-direction: column` so the button row is always pinned to the bottom via `margin-top: auto`.
- Tech stack badges: `rgba(56,189,248,0.1)` background, accent border, Fira Code font.
- Two button variants: outline (GitHub) and filled (Live Demo).

### 6.6 Contact Form
- Each input wrapped in `.input-group` with an absolutely positioned Font Awesome icon.
- Focus state: accent border + `0 0 0 3px rgba(56,189,248,0.1)` glow ring.
- WhatsApp button: green (`#25D366`), Email button: accent blue.

### 6.7 Contact Info Rows
- Each row is an `<a>` tag for full clickability.
- Left: 40×40 icon badge (`rgba(56,189,248,0.1)` background).
- Right: uppercase muted label + value text.
- Hover: slides right 5px, accent border.

### 6.8 Footer
- Logo + tagline + social icon circles row.
- Divider line, then copyright below.

---

## 7. Animations & Transitions

| Element              | Animation                          | Duration  |
|----------------------|------------------------------------|-----------|
| Profile image        | Float up/down (translateY 0→-12px) | 4s infinite |
| Scroll-down arrow    | Bounce (translateY 0→8px)          | 2s infinite |
| Typewriter cursor    | Blink (opacity 1→0)               | 0.8s step-end |
| Scroll reveal        | Fade + translateY(40px→0)         | 0.7s ease |
| Hover on cards       | translateY(-8px) + glow shadow    | 0.3s ease |
| Nav underline slide  | width 0→100%                       | 0.3s ease |
| Contact info row     | translateX(5px)                    | 0.3s ease |
| Hamburger → X        | rotate + translate spans          | 0.3s ease |
| Navbar shadow        | box-shadow on `.scrolled`         | 0.3s ease |

---

## 8. JavaScript Architecture

| Feature            | Mechanism |
|--------------------|-----------|
| Typewriter         | `setTimeout` recursion, `roles[]` array, `isDeleting` flag |
| Hamburger toggle   | `classList.toggle("open")` on button and `<ul>` |
| Active nav         | `IntersectionObserver`-style scroll check against each `section[id]` |
| Scroll shadow      | `scroll` event → `header.classList.toggle("scrolled")` |
| Scroll reveal      | `scroll` event → `getBoundingClientRect().top < windowHeight - 80` |
| WhatsApp form      | Builds `wa.me` URL with `encodeURIComponent` message |
| Email form         | Builds `mailto:` URL with encoded subject and body |

---

## 9. File Dependencies

```
index.html
 ├── style.css
 ├── script.js
 ├── prince.jpg          (profile photo)
 ├── tech-bg.png         (hero background)
 ├── fonts.googleapis.com (Inter, Fira Code)
 └── cdnjs (Font Awesome 6.5)
```

---

## 10. Future Design Considerations

- Dark/light mode toggle using a CSS class swap on `<body>`.
- Animated section entrance with individual card stagger delays.
- A dedicated "Experience" or "Education" timeline section.
- Project filter tabs (All / Web / Tools).
- A "Back to Top" floating button.
