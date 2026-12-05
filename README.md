# Prince Maurya — Full Stack Developer Portfolio

A modern, responsive personal portfolio website built with pure HTML, CSS, and JavaScript — no frameworks, no build tools.

---

## 🌐 Live Preview

> Open `index.html` in any browser to view the portfolio locally.

---

## 📋 Sections

| Section | Description |
|---------|-------------|
| **Home** | Hero with profile photo, typewriter role animation, "View My Work" + "Hire Me" buttons, and social icon links |
| **About** | Introduction, stats grid (projects, technologies, degree, passion), journey card, and Resume download button |
| **Skills** | 8 skill cards with Font Awesome icons covering languages, web tech, and tools |
| **Projects** | Three featured projects with descriptions, tech stack badges, and GitHub / Live Demo buttons |
| **Contact** | Message form (WhatsApp & Email) + structured info cards for Email, GitHub, LinkedIn, and WhatsApp |

---

## 🛠️ Tech Stack

- **HTML5** — Semantic page structure and content
- **CSS3** — Custom properties, CSS Grid, Flexbox, animations, and responsive design
- **JavaScript (Vanilla)** — Typewriter effect, hamburger menu, active nav tracking, scroll reveal, and contact form logic
- **Google Fonts** — Inter (body) + Fira Code (monospace accents)
- **Font Awesome 6.5** — Icons throughout skills, buttons, contact, and footer

---

## ✨ Features

- **Typewriter Effect** — Hero subtitle cycles through: Full Stack Developer → Problem Solver → Web Developer → Software Engineer
- **Hamburger Menu** — Animated 3-line → X toggle with full mobile dropdown
- **Active Nav Highlight** — Current section's nav link is highlighted while scrolling
- **Navbar Scroll Shadow** — Header gains a shadow after scrolling 20px
- **Floating Profile Image** — Subtle up/down animation on the hero photo
- **Scroll Reveal** — Sections fade in as they enter the viewport
- **Stats Grid** — 4 stat cards in the About section (3+ Projects, 8+ Technologies, BCA, 100% Passion)
- **Skill Icons** — Font Awesome icons for each technology (Python, Java, HTML5, CSS3, JS, GitHub, etc.)
- **Project Cards** — Buttons pinned to the bottom of each card via flexbox column layout
- **Icon-in-Input Fields** — Contact form inputs have embedded Font Awesome icons
- **Contact Info Rows** — Structured rows with icon badge, label, and value for each channel
- **WhatsApp Integration** — Pre-fills a WhatsApp message with the visitor's name and message
- **Email Integration** — Opens the default mail client with a pre-filled subject and body
- **Responsive Design** — Fully adapts from desktop (4-col skills grid) down to mobile (1-col stacked layout)
- **Glassmorphism Navbar** — `backdrop-filter` blur with semi-transparent background
- **CSS Variables** — Full `:root` token system for colors, radii, transitions, and fonts

---

## 📁 Project Structure

```
Prince-Portfolio/
├── index.html       # Main HTML — all sections and structure
├── style.css        # All styles, animations, and responsive rules
├── script.js        # Typewriter, hamburger, scroll reveal, contact form
├── prince.jpg       # Profile photo
├── tech-bg.png      # Hero section background image
└── README.md        # Project documentation
```

---

## 🚀 Getting Started

No installation required — just open the file.

```bash
git clone https://github.com/PrinceBCA-2028/Prince-Portfolio.git
cd Prince-Portfolio
# Open index.html in your browser
```

---

## 🔧 Customization

| What | Where |
|------|-------|
| Typewriter roles | `roles` array at the top of `script.js` |
| WhatsApp number | `whatsappNumber` constant in `script.js` (include country code) |
| Email address | `myEmail` constant in `script.js` |
| Profile photo | Replace `prince.jpg` (or update `src` in `index.html`) |
| Projects | Edit the `.project-card` blocks in the `#projects` section of `index.html` |
| Color theme | Update CSS variables in the `:root` block of `style.css` |
| Stats | Edit the `.stat-card` values in the `#about` section of `index.html` |

---

## 📬 Contact

| Platform | Link |
|----------|------|
| 📧 Email | [prince.maurya.bca@gmail.com](mailto:prince.maurya.bca@gmail.com) |
| 💻 GitHub | [PrinceBCA-2028](https://github.com/PrinceBCA-2028) |
| 🔗 LinkedIn | [prince-maurya-bb723b369](https://www.linkedin.com/in/prince-maurya-bb723b369/) |
| 💬 WhatsApp | +91 897 949 8310 |

---

## 📄 License

© 2026 Prince Maurya. All Rights Reserved.
