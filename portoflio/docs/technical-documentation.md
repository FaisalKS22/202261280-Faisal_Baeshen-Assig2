# Technical Documentation

## Project Overview

This personal portfolio website is a single-page application built with vanilla HTML, CSS, and JavaScript. It is designed to showcase projects, skills, and provide a contact form, all wrapped in a modern themed UI with interactive features added in Assignment 2.

---

## Architecture

The application follows a **static site** architecture with no build tools or frameworks:

```
Browser → index.html → css/styles.css  (styling + theme system)
                      → js/script.js   (interactivity + API calls)
                      → assets/        (media files)
                      → fonts/         (custom Arabic font)
```

All logic runs client-side. There is no backend or database. Data persistence uses the browser's `localStorage` API.

---

## File Descriptions

| File | Purpose |
|------|---------|
| `index.html` | Main HTML document containing all page sections (nav, hero, projects, skills, fun fact, contact, footer). Uses semantic HTML5 elements with `data-theme` attribute for theming. |
| `css/styles.css` | Complete stylesheet with CSS custom properties for dark/light theming, Flexbox & Grid layouts, responsive breakpoints, animations, and transitions. |
| `js/script.js` | Handles theme toggling with localStorage, mobile navigation, time-based greeting, contact form validation with animated feedback, project filtering/search, fun fact API integration, scroll animations, and active nav highlighting. |
| `assets/` | Project screenshot images used in the Projects section. |
| `fonts/` | Custom Arabic font (Saudi) used for the hero watermark text. |

---

## Features in Detail

### 1. Dark / Light Theme Toggle (Assignment 2 — Data Handling)
- Uses the `data-theme` attribute on `<html>` to switch between two sets of CSS custom property values.
- **Dark theme**: Black/teal colour palette with glassmorphism effects.
- **Light theme**: Warm off-white/green palette designed for readability.
- The user's preference is stored in `localStorage` under the key `"portfolio-theme"`.
- On page load, `getStoredTheme()` retrieves the saved preference (defaults to `"dark"`).
- `applyTheme()` updates the DOM attribute and saves to `localStorage`.
- Theme icon toggles between 🌙 (dark) and ☀️ (light).

### 2. Project Filtering & Live Search (Assignment 2 — Dynamic Content)
- **Filter buttons**: All, Next.js, Flutter, React, Python — clicking a button hides non-matching project cards.
- **Search input**: Filters projects in real-time as the user types. Searches card title, description, and tags.
- **Combined logic**: `applyFilters()` checks both the active filter tag and the search query. A project card must match both to be visible.
- **Empty state**: When no cards match, a friendly "No projects found" message appears with a "Clear Search" button.
- Cards use `data-tags` HTML attributes for tag-based filtering.

### 3. Fun Fact API Integration (Assignment 2 — Data Handling)
- **API used**: [uselessfacts.jsph.pl/api/v2/facts/random](https://uselessfacts.jsph.pl/api/v2/facts/random?language=en)
- **Loading state**: A spinner and "Loading a fun fact…" message display while fetching.
- **Success state**: The fact text appears with a fade-in animation. Re-triggers on each new fact.
- **Error state**: If the fetch fails (network error, non-OK status), a friendly error message is shown: "Couldn't load a fun fact right now."
- **"New Fact" button**: Calls `fetchFunFact()` again, cycling through random facts.

### 4. Contact Form Validation (Assignment 1 + 2 Enhancement)
- **Validation rules**:
  - **Name**: at least 2 characters
  - **Email**: validated against regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
  - **Message**: at least 10 characters
- **Error display**: Error messages appear below each field. Invalid fields get a red border and glow (`.has-error` class).
- **Shake animation**: Error messages shake horizontally for 0.4s to draw attention.
- **Real-time clearing**: Errors clear as the user types (via `input` event listeners).
- **Toast notifications**: Success → green toast; Error → red toast. Toasts auto-hide after 4 seconds using max-height transition.

### 5. Time-Based Greeting (Assignment 1)
A self-invoking function checks `new Date().getHours()` and sets a greeting message:
- 05:00–11:59 → "Good morning! ☀️"
- 12:00–16:59 → "Good afternoon! 🌤️"
- 17:00–20:59 → "Good evening! 🌅"
- 21:00–04:59 → "Hello, night owl! 🌙"

### 6. Scroll Animations (Assignment 1)
Uses the **Intersection Observer API** to add a `.visible` class to `.fade-in` elements when they enter the viewport (threshold: 15%). Each element animates once and is then unobserved for performance. Staggered delays are applied via CSS `nth-child` rules.

### 7. Scroll-to-Top Button (Assignment 2 — Animation)
- A fixed floating button appears (opacity + translateY transition) when `window.scrollY > 400`.
- On click, smoothly scrolls to the top using `window.scrollTo({ behavior: 'smooth' })`.
- On hover, the button changes colour and lifts upward.

### 8. Active Nav Link Highlighting (Assignment 2 — Animation)
- A second `IntersectionObserver` watches all `section[id]` and `header[id]` elements.
- When a section enters the viewport (30% threshold), the corresponding nav link gets an `.active` class with an underline and accent colour.

### 9. Ambient Page Glow (Assignment 1)
`body::before` and `body::after` pseudo-elements create a soft gradient along the left and right edges of the page.

### 10. Responsive Design (Assignment 1)
Three breakpoints are defined using `@media` queries:

| Breakpoint | Target |
|------------|--------|
| `> 1024px` | Desktop — multi-column layouts |
| `601–1024px` | Tablet — adjusted spacing |
| `≤ 768px` | Mobile — single-column, hamburger nav |
| `≤ 480px` | Small phone — reduced font sizes |

---

## Browser Compatibility

Tested and compatible with:
- Google Chrome (latest)
- Mozilla Firefox (latest)
- Microsoft Edge (latest)
- Safari (latest)

All features use widely supported web standards (Intersection Observer, CSS Custom Properties, Fetch API, localStorage, Flexbox, Grid).

---

## Performance Considerations

- Images use `loading="lazy"` for deferred loading.
- Google Fonts use `preconnect` hints for faster font loading.
- CSS transitions are GPU-accelerated (`transform`, `opacity`).
- No external JavaScript libraries — minimal bundle size.
- IntersectionObserver is used instead of scroll events for better performance.
- Animations are unobserved after triggering to avoid unnecessary reflows.
