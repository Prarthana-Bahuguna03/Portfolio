# Portfolio Website Generation Prompt
> For: Prarthana Bahuguna — Senior Full Stack Software Engineer

---

## Overview

Build a fully responsive, single-page personal portfolio website for **Prarthana Bahuguna**,
a Senior Full Stack Software Engineer with 7+ years of experience.
The design must feel **nerdy but minimal** — no clutter, no overdesign.
Every element should earn its place on the page.

---

## Design Philosophy

> "Less noise. More signal."

- **Minimal layout:** Lots of whitespace, clean grid, nothing decorative unless functional
- **Nerdy personality:** Expressed through micro-details — not loud animations or effects
- **Dark theme** as default with an optional light mode toggle
- **Typography-first design:** Let fonts and spacing do the heavy lifting

---

## Visual Language

### Color Palette

| Token | Value | Usage |
|---|---|---|
| Background | `#0a0a0a` | Page base |
| Surface | `#111111` | Cards, sections |
| Primary Accent | `#00ff99` | Highlights, hover states |
| Secondary Accent | `#5c6bc0` | Tags, labels |
| Text Primary | `#e0e0e0` | Body copy |
| Text Muted | `#555555` | Subtitles, dates |
| Border / Divider | `#1e1e1e` | Section separators |

---

### Typography

- **Headings:** `JetBrains Mono` or `Fira Code` — monospace, nerdy signal
- **Body:** `Inter` or `DM Sans` — clean and readable
- **Tags / Labels:** Monospace, uppercase with letter-spacing

---

### Nerdy Micro-details (subtle, not flashy)

- Section headings prefixed with `//` like code comments
- Skill tags styled as inline code: `react` `node.js` `typescript`
- Single blinking cursor after hero name — nowhere else
- One typewriter effect in hero only — nothing else animates
- Work/education timestamps styled as `// 2018 → present`
- Footer easter egg: `console.log("thanks for visiting 👾")`
- Thin `1px` borders instead of box shadows
- Hover state: subtle green left-border flash or underline — no scale or zoom effects

---

### What to AVOID

- No particle effects, matrix rain, or heavy canvas animations
- No glassmorphism or gradient overload
- No neon glow everywhere
- No 3D card flips or scroll-triggered explosion effects
- No emoji overuse — keep it dry and understated
- No skill bars, percentages, or pie charts — they are noise

---

## Layout Structure

Single-page with smooth scroll. Fixed minimal navbar at top.

```
[ Navbar: name/logo + nav links + theme toggle ]
[ Hero ]
[ Work Experience ]
[ Skills ]
[ Projects ]
[ Education ]
[ Achievements ]
[ Hobbies ]
[ Contact + Socials ]
[ Footer ]
```

---

## Sections

---

### // 01 — Hero

- **Name:** Prarthana Bahuguna
  - Large monospace font
  - Single blinking cursor after name — no other effects
- **Typewriter effect** cycling through:
  - `Senior Full Stack Engineer`
  - `React · Node.js · Python`
  - `Odoo / ERP Specialist`
  - `7+ Years of Building Things`
- **Short bio:**
  > Full stack engineer who builds clean, scalable systems and occasionally wins dance competitions.
- **CTA Buttons** (minimal, outlined style):
  - `./view_resume.sh` → links to resume
  - `./contact_me.sh` → scrolls to contact section
- No hero image. No avatar. Let the text speak.

---

### // 02 — Work Experience

Display as a clean **left-bordered vertical timeline**.

```
| // 15 Jan 2018 → Present
| Software Engineer
| Code Cube Technology
```

**Key Responsibilities:**
- Design, development and testing of Odoo (OpenERP) addons, projects, products and interfaces
- Customer-facing guidance on Odoo module functionality
- Writing maintainable code that efficiently maps to business requirements
- Cross-team collaboration for on-time delivery of features and documentation

---

### // 03 — Skills

Display as a **flat, compact tag grid**.
Grouped under minimal category labels. No progress bars. No percentages.

```
Frontend   →   React, Vue.js, Next.js, Redux, TypeScript
Backend    →   Node.js, Python, FastAPI
Database   →   SQL
DevOps     →   Docker, Kubernetes, Linux
Testing    →   Jest, Vitest
```

Tags rendered as inline code blocks: `react` `node.js` `typescript` `python`
`vue.js` `next.js` `sql` `linux` `docker` `kubernetes` `redux` `jest` `vitest` `fastapi`

---

### // 04 — Personal Projects

Display as a **minimal card grid** — 2 columns on desktop, 1 on mobile.

Each card structure:
```
┌─────────────────────────────────┐
│ project_name.tsx                │
│ Short one-line description      │
│                                 │
│ [react] [node] [typescript]     │
│                          → live │
└─────────────────────────────────┘
```

- Thin `1px` border, no shadow
- Hover: left border flashes to `#00ff99`
- If no projects are provided, render placeholder card:
  `// TODO: push projects to github`

---

### // 05 — Education

Render as a **clean minimal table** with subtle row dividers.
Highlight MCA row — that's where Rank 3 was secured.

| Degree | Institution | Year | Score |
|---|---|---|---|
| MCA | DIT University (Dehradun Institute of Technology), Dehradun | 2016–18 | 9.04 CGPA |
| BCA | Uttaranchal University (Uttaranchal Institute of Technology), Dehradun | 2016 | 75.77% |
| 12th — CBSE | Doon Valley Public School, Dehradun | 2013 | 7.0 CGPA |
| 10th — CBSE | Doon Valley Public School, Dehradun | 2011 | 7.0 CGPA |

---

### // 06 — Achievements

No trophy icons. No badge animations.
Render as a **plain numbered list with a thin left accent border**.

```
01   Rank 3rd — MCA Examination, Batch 2016–17, DIT University
02   Won Western Dance Competition — Uttaranchal University
03   Overall Coordinator — Fresher's Party, DIT University Dehradun
04   Student Coordinator — Training & Placement Cell, DIT University
```

> Note: The dance win sitting quietly next to the academic rank is the personality of this page.
> Don't hide it. Don't over-style it either.

---

### // 07 — Hobbies

One line. Dead simple. Rendered as small pill tags or inline comma-separated text.

`dancing` `open source` `reading tech blogs` `tinkering with side projects` `sci-fi`

---

### // 08 — Contact + Socials

Minimal **icon row** — no big contact form unless requested.
Icons are simple SVG or Lucide icons. No color except on hover (accent green).

| Platform | Handle / Link |
|---|---|
| LinkedIn | https://linkedin.com/in/prarthnabahuguna |
| GitHub | https://github.com/prarthana-bahuguna03 |
| Email | prarthana.bahuguna.pb03@gmail.com |
| Instagram | https://www.instagram.com/prarthana_bahuguna/ |

Optional: a single-line contact prompt styled as:
```
> reach_out --via email or linkedin
```

---

### // Footer

- Minimal. One line.
- Left: `© Prarthana Bahuguna`
- Right: `console.log("thanks for visiting 👾")`
- No extra links. No clutter.

---

## Technical Requirements

- **Framework:** React with Next.js (preferred) or plain HTML/CSS/JS
- **Styling:** Tailwind CSS or CSS Modules — no heavy UI libraries
- **Fonts:** Load via Google Fonts — `JetBrains Mono` + `Inter`
- **Responsive:** Mobile-first. Works cleanly on 320px to 1440px+
- **Performance:** No unnecessary JS. Animations must be CSS-only where possible
- **Accessibility:** Semantic HTML, proper contrast ratios, keyboard navigable
- **Deployment-ready:** Should work on Vercel or GitHub Pages out of the box

---

## Tone of the Site

> Competent. Quiet. A little nerdy. Not trying too hard.

The site should feel like it was built by an engineer who knows what they're doing
and doesn't need to prove it with flashy effects.
The details do the talking.
