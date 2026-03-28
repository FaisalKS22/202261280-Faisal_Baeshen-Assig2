# Personal Portfolio — Assignment 2

A responsive personal portfolio website built with HTML, CSS, and JavaScript. This is an enhanced version of Assignment 1, featuring dynamic content filtering, theme switching with persistence, a public API integration, animated user feedback, and modern interactive features.

## Live Demo

> _Optional: add a GitHub Pages / Netlify / Vercel link here after deployment._

## Features

### 🎨 Interactive Features (Assignment 2 Additions)
- **Dark / Light Theme Toggle** — switch between themes with one click; preference is saved in `localStorage` and persists across sessions.
- **Project Filtering** — filter projects by technology tag (All, Next.js, Flutter, React, Python) with animated transitions.
- **Live Search** — search projects in real-time as you type, with a friendly empty-state message when no results match.
- **Fun Fact API** — fetches random fun facts from a public API with a loading spinner, error handling, and a "New Fact" button.
- **Animated Form Feedback** — contact form validates inputs in real-time, shows shake animations on errors, and displays toast notifications on success/error.
- **Scroll-to-Top Button** — appears when scrolling down, smoothly scrolls back to the top on click.
- **Active Section Highlighting** — nav links highlight as you scroll through sections.

### 🏗️ Carried Over from Assignment 1
- **Responsive Design** — works on desktop, tablet, and mobile using CSS Grid & Flexbox.
- **Time-Based Greeting** — hero section greeting changes by time of day.
- **Scroll Animations** — elements fade in as the user scrolls (Intersection Observer).
- **Mobile Navigation** — hamburger menu with smooth slide-in panel.
- **Cycling Tagline** — hero tagline rotates between phrases with a smooth animation.

## Tech Stack

| Layer     | Technology                                    |
|-----------|-----------------------------------------------|
| Structure | HTML5 (semantic)                              |
| Styling   | CSS3 (custom properties, Flexbox, Grid)       |
| Logic     | Vanilla JavaScript (ES6+)                     |
| Fonts     | Google Fonts – Inter                          |
| API       | [uselessfacts.jsph.pl](https://uselessfacts.jsph.pl/) |

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/<repo-name>.git
   cd <repo-name>
   ```
2. **Open locally** — simply open `index.html` in any modern browser.  
   Alternatively, use a local dev server:
   ```bash
   npx serve .
   ```
3. No build step or dependencies are needed.

## Folder Structure

```
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   └── (project images)
├── fonts/
│   └── Saudi/ (custom Arabic font)
├── docs/
│   ├── ai-usage-report.md
│   └── technical-documentation.md
├── README.md
└── .gitignore
```

## Assignment 2 Requirements Met

| Requirement                | Implementation                                                         |
|----------------------------|------------------------------------------------------------------------|
| Dynamic Content            | Project filter by tag + live search with empty state                    |
| Data Handling              | `localStorage` for theme preference + Fun Fact public API              |
| Animation & Transitions    | Fade-in scroll animations, hover effects, toast animations, shake errors |
| Error Handling & Feedback  | Form validation errors, API error messages, loading spinner, empty states |
| AI Enhancement             | Used Antigravity (AI coding assistant) — see `docs/ai-usage-report.md` |

## AI Usage Summary

AI tools (Antigravity by Google DeepMind, GitHub Copilot) were used to assist with code generation, interactive feature implementation, and documentation. All AI-generated output was reviewed, modified, and tested. Full details are in [`docs/ai-usage-report.md`](docs/ai-usage-report.md).

## License

This project was created for academic purposes.
