# Requirements — Prince Maurya Portfolio

## 1. Overview

A personal portfolio website for Prince Maurya, a Full Stack Developer pursuing a BCA degree. The site must present his identity, skills, projects, and contact information in a professional, modern, and fully responsive format using only HTML, CSS, and vanilla JavaScript — no frameworks or build tools.

---

## 2. Functional Requirements

### 2.1 Navigation
- FR-01: A fixed navbar must remain visible at all times while scrolling.
- FR-02: Clicking a nav link must smooth-scroll to the corresponding section.
- FR-03: The nav link for the currently visible section must be highlighted.
- FR-04: On screens ≤ 768px, nav links must collapse into a hamburger menu.
- FR-05: The hamburger must toggle open/close and animate into an X when open.
- FR-06: Clicking any nav link while the mobile menu is open must close the menu.

### 2.2 Hero Section
- FR-07: Display a circular profile photo with a gradient border.
- FR-08: Display a typewriter animation cycling through developer role titles.
- FR-09: Provide a "View My Work" button linking to the Projects section.
- FR-10: Provide a "Hire Me" button linking to the Contact section.
- FR-11: Display social icon links for GitHub, LinkedIn, and Email.
- FR-12: Display a scroll-down arrow that links to the About section.

### 2.3 About Section
- FR-13: Display a written introduction (minimum two paragraphs).
- FR-14: Display a "Resume" download button.
- FR-15: Display a "Let's Connect" button linking to the Contact section.
- FR-16: Display a "My Journey" card with a brief description.
- FR-17: Display a 2×2 stats grid showing: Projects Built, Technologies, Degree, and Passion.

### 2.4 Skills Section
- FR-18: Display one card per skill, each with an icon, name, and category label.
- FR-19: Skills covered: C, Python, C++, Java, HTML5, CSS3, JavaScript, Git & GitHub.

### 2.5 Projects Section
- FR-20: Display at least three project cards.
- FR-21: Each card must show: icon, title, description, tech stack badges, GitHub button, and Live Demo button.
- FR-22: GitHub buttons must link to the developer's GitHub profile.

### 2.6 Contact Section
- FR-23: Provide a contact form with Name and Message fields.
- FR-24: The WhatsApp button must open `wa.me` with the visitor's name and message pre-filled.
- FR-25: The Email button must open the default mail client with subject and body pre-filled.
- FR-26: Both buttons must validate that name and message are not empty before proceeding.
- FR-27: Display structured contact info rows for Email, GitHub, LinkedIn, and WhatsApp.

### 2.7 Footer
- FR-28: Display the logo, a tagline, and social icon links.
- FR-29: Display a copyright notice with the current year.

---

## 3. Non-Functional Requirements

### 3.1 Performance
- NFR-01: No external JavaScript libraries or CSS frameworks.
- NFR-02: Fonts and icons loaded from CDN (Google Fonts, Font Awesome).
- NFR-03: The page must be fully functional by opening `index.html` with no server required.

### 3.2 Responsiveness
- NFR-04: Layout must be usable on all screen sizes from 320px to 1440px wide.
- NFR-05: Skills grid: 4 columns ≥ 768px, 2 columns ≤ 768px, 1 column ≤ 400px.
- NFR-06: Projects grid: 3 columns ≥ 900px, 2 columns ≤ 900px, 1 column ≤ 600px.
- NFR-07: Contact grid: 2 columns ≥ 650px, 1 column ≤ 650px.
- NFR-08: About grid: 2 columns ≥ 768px, 1 column ≤ 768px.

### 3.3 Accessibility
- NFR-09: All interactive elements must have meaningful `aria-label` attributes where visible text is absent.
- NFR-10: Images must have descriptive `alt` text.
- NFR-11: Buttons must have clear, descriptive labels.

### 3.4 Visual Design
- NFR-12: Color theme must follow a dark navy palette with sky-blue (`#38bdf8`) as the accent.
- NFR-13: All design tokens (colors, radii, transitions, fonts) must be defined as CSS custom properties in `:root`.
- NFR-14: Typography: Inter for body text, Fira Code for monospace/code accents.

### 3.5 Maintainability
- NFR-15: All sections must be clearly commented in `index.html`.
- NFR-16: CSS must be organized into numbered sections matching the page structure.
- NFR-17: `script.js` must be organized into clearly labeled feature blocks.

---

## 4. Browser Support

| Browser | Minimum Version |
|---------|----------------|
| Chrome  | 90+            |
| Firefox | 88+            |
| Edge    | 90+            |
| Safari  | 14+            |

---

## 5. Out of Scope

- Backend or server-side logic
- Database or form submission storage
- Authentication or user accounts
- CMS integration
- Automated testing
