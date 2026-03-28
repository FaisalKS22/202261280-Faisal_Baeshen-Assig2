# AI Usage Report

## Tools Used & Use Cases

| Tool | How It Was Used |
|------|-----------------|
| **Antigravity (Google DeepMind)** | AI-powered coding assistant used to enhance portfolio interactivity — generated project filtering/search, theme toggle with localStorage, API integration for fun facts, animated toast notifications, and updated documentation. |
| **GitHub Copilot** | Assisted with code completion and inline suggestions while editing in VS Code. |
| **Claude (Anthropic)** | Used in Assignment 1 for initial HTML structure, CSS styling, and JavaScript interactivity. |

---

## Assignment 2 — Specific AI Interactions

### 1. Project Filtering & Search System
- **Prompt idea**: "Add project filtering by technology tags and a live search input."
- **AI output**: Generated JavaScript logic using `data-tags` attributes on cards, filter buttons with `.active` class toggling, and a search function that filters by title, description, and tags in real-time.
- **My modifications**: Adjusted the filter categories to match my actual project technologies (Next.js, Flutter, React, Python). Added smooth CSS transitions for cards hiding/showing.

### 2. Dark/Light Theme Toggle with localStorage
- **Prompt idea**: "Implement a theme toggle that saves the user's preference."
- **AI output**: Generated a complete theming system using CSS `[data-theme]` selectors with separate custom property values for light and dark themes, plus JS logic to read/write `localStorage`.
- **My modifications**: Customised the light theme colour palette to complement my existing dark teal-green theme. Ensured smooth 0.5s transitions on all theme-sensitive elements.

### 3. Fun Fact API Integration
- **Prompt idea**: "Fetch and display a random fun fact from a public API."
- **AI output**: Generated async/await fetch logic with loading spinner, error handling, and a "New Fact" button. Uses the [uselessfacts.jsph.pl](https://uselessfacts.jsph.pl/) API.
- **My modifications**: Styled the fun fact card to match the portfolio's glassmorphism aesthetic. Added re-trigger animation when loading a new fact. Ensured the error message is user-friendly.

### 4. Animated Contact Form Feedback
- **Prompt idea**: "Improve the contact form with animated error messages and toast notifications."
- **AI output**: Generated shake animation on error messages, real-time error clearing on input, and a toast notification system that slides in/out.
- **My modifications**: Tuned the shake animation timing and toast duration. Added `.has-error` class on form groups to highlight invalid inputs with a red border and glow.

### 5. Scroll-to-Top Button & Active Nav Highlighting
- **Prompt idea**: "Add a scroll-to-top button and highlight the active section in the nav."
- **AI output**: Generated an IntersectionObserver-based active nav link system and a floating scroll-to-top button with show/hide logic.
- **My modifications**: Styled the button to match the existing design system. Adjusted the observer thresholds for accurate section detection.

---

## Benefits & Challenges

### Benefits
- **Faster feature implementation** — AI generated working code for complex interactive features (filtering, API calls) in seconds, which I then refined.
- **Learning new patterns** — Introduced me to toast notification patterns, real-time input validation, and advanced IntersectionObserver usage.
- **Code consistency** — AI helped maintain consistent coding style and naming conventions across 200+ lines of JavaScript.
- **Documentation** — AI drafted structured documentation which I reviewed and personalised.

### Challenges
- **Contextual accuracy** — The AI occasionally generated filter categories that didn't match my projects (e.g., "Angular"), requiring manual correction.
- **Design alignment** — Light theme colours needed manual tuning to work harmoniously with the existing dark theme palette.
- **Understanding complexity** — The filter+search combination logic required careful review to understand how tag matching and text search interact.

---

## Learning Outcomes

1. **localStorage API** — Learned how to persist user preferences across sessions using `localStorage.getItem()` and `localStorage.setItem()`.
2. **Fetch API with error handling** — Gained practical experience with `async/await`, `try/catch`, and displaying appropriate UI states (loading, success, error).
3. **Dynamic DOM manipulation** — Understood how to show/hide elements, toggle classes, and create interactive filters without any libraries.
4. **CSS theming with custom properties** — Learned how `[data-theme]` selectors override CSS custom properties to create a complete theme system.
5. **Toast notification pattern** — Discovered the common UX pattern of non-intrusive success/error messages using max-height transitions.
6. **Real-time input validation** — Learned how to clear errors on `input` events for a more responsive user experience.

---

## Responsible Use & Modifications

All AI-generated code was treated as a **starting point**, not a final product. The following steps were taken to ensure academic integrity:

1. **Review** — Every line of AI output was read and understood before incorporating it into the project.
2. **Modification** — I customised colours, animations, content, and logic to fit my portfolio. Examples:
   - Changed filter categories to match my real projects
   - Tuned animation durations and easing curves
   - Adjusted light theme palette for visual harmony
   - Personalised all content and descriptions
3. **Testing** — All features were manually tested across Chrome, Firefox, and Edge, as well as on mobile viewport sizes.
4. **Documentation** — This report transparently documents every way AI was used in the project.

> I understand that AI tools are assistants, not replacements for learning. I ensured that I can explain every part of my code and the decisions behind it.
