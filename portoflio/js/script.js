/* ==========================================================
   Portfolio – script.js
   Assignment 2 – Interactive Features
   Handles: theme toggle with localStorage, smooth scrolling,
   mobile nav, greeting, contact form validation with feedback,
   scroll animations, project filtering/search, fun fact API,
   scroll-to-top button, and active nav highlighting.
   ========================================================== */

// ────────────────────────────────────────────────
// 1. DOM Element References
// ────────────────────────────────────────────────
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const greetingEl = document.getElementById("greeting");
const contactForm = document.getElementById("contact-form");
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const scrollTopBtn = document.getElementById("scroll-top-btn");

// ────────────────────────────────────────────────
// 2. Theme Toggle (localStorage)
//    Saves user preference so it persists across
//    page reloads. Falls back to dark theme.
// ────────────────────────────────────────────────
function getStoredTheme() {
  return localStorage.getItem("portfolio-theme") || "dark";
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  if (themeIcon) {
    themeIcon.textContent = theme === "dark" ? "🌙" : "☀️";
  }
  localStorage.setItem("portfolio-theme", theme);
}

// Apply saved theme immediately on load
applyTheme(getStoredTheme());

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
  });
}

// ────────────────────────────────────────────────
// 3. Cycling Tagline Animation
// ────────────────────────────────────────────────
const cycleEl = document.getElementById("cycle-text");
const phrases = ["Aspiring Web Developer", "Tech Enthusiast", "AI Specialist"];
let phraseIndex = 0;

if (cycleEl) {
  setInterval(() => {
    cycleEl.classList.add("fade-out");
    setTimeout(() => {
      phraseIndex = (phraseIndex + 1) % phrases.length;
      cycleEl.textContent = phrases[phraseIndex];
      cycleEl.classList.remove("fade-out");
    }, 500);
  }, 3000);
}

// ────────────────────────────────────────────────
// 4. Mobile Navigation Toggle
// ────────────────────────────────────────────────
if (navToggle) {
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("active");
    navMenu.classList.toggle("open");
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", !expanded);
  });
}

// Close mobile menu when a link is clicked
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navToggle) {
      navToggle.classList.remove("active");
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
});

// ────────────────────────────────────────────────
// 5. Time-Based Greeting
//    Displays a greeting in the hero section that
//    changes based on the time of day.
// ────────────────────────────────────────────────
(function setGreeting() {
  const hour = new Date().getHours();
  let message;

  if (hour >= 5 && hour < 12) {
    message = "Good morning! ☀️";
  } else if (hour >= 12 && hour < 17) {
    message = "Good afternoon! 🌤️";
  } else if (hour >= 17 && hour < 21) {
    message = "Good evening! 🌅";
  } else {
    message = "Hello, night owl! 🌙";
  }

  if (greetingEl) {
    greetingEl.textContent = message;
  }
})();

// ────────────────────────────────────────────────
// 6. Contact Form Validation with Animated Feedback
//    Client-side validation with user-friendly
//    error messages and toast notifications.
// ────────────────────────────────────────────────
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;

    // --- Name validation ---
    const nameInput = document.getElementById("name");
    const nameError = document.getElementById("name-error");
    const nameGroup = nameInput.closest(".form-group");
    if (nameInput.value.trim().length < 2) {
      nameError.textContent = "Please enter your name (at least 2 characters).";
      nameError.classList.add("shake");
      nameGroup.classList.add("has-error");
      isValid = false;
    } else {
      nameError.textContent = "";
      nameGroup.classList.remove("has-error");
    }

    // --- Email validation ---
    const emailInput = document.getElementById("email");
    const emailError = document.getElementById("email-error");
    const emailGroup = emailInput.closest(".form-group");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      emailError.textContent = "Please enter a valid email address.";
      emailError.classList.add("shake");
      emailGroup.classList.add("has-error");
      isValid = false;
    } else {
      emailError.textContent = "";
      emailGroup.classList.remove("has-error");
    }

    // --- Message validation ---
    const messageInput = document.getElementById("message");
    const messageError = document.getElementById("message-error");
    const messageGroup = messageInput.closest(".form-group");
    if (messageInput.value.trim().length < 10) {
      messageError.textContent = "Message must be at least 10 characters.";
      messageError.classList.add("shake");
      messageGroup.classList.add("has-error");
      isValid = false;
    } else {
      messageError.textContent = "";
      messageGroup.classList.remove("has-error");
    }

    // Remove shake class after animation completes
    setTimeout(() => {
      document.querySelectorAll(".shake").forEach((el) => el.classList.remove("shake"));
    }, 400);

    // --- Toast feedback ---
    const toast = document.getElementById("form-toast");
    if (isValid) {
      // Show success toast
      showToast(toast, "✅ Message sent successfully!", "toast-success");
      contactForm.reset();
      // Remove all error states
      document.querySelectorAll(".has-error").forEach((g) => g.classList.remove("has-error"));
    } else {
      showToast(toast, "⚠️ Please fix the errors above.", "toast-error");
    }
  });

  // Real-time error clearing on input
  ["name", "email", "message"].forEach((fieldId) => {
    const input = document.getElementById(fieldId);
    if (input) {
      input.addEventListener("input", () => {
        const group = input.closest(".form-group");
        const error = document.getElementById(`${fieldId}-error`);
        if (error) error.textContent = "";
        if (group) group.classList.remove("has-error");
      });
    }
  });
}

/**
 * Show a toast notification that auto-hides after a delay.
 */
function showToast(toastEl, message, type) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.className = "toast " + type + " toast-show";
  setTimeout(() => {
    toastEl.classList.remove("toast-show");
  }, 4000);
}

// ────────────────────────────────────────────────
// 7. Scroll Fade-In Animation
//    Uses IntersectionObserver to add a "visible"
//    class when elements scroll into view.
// ────────────────────────────────────────────────
const fadeElements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // animate once
      }
    });
  },
  { threshold: 0.15 }
);

fadeElements.forEach((el) => observer.observe(el));

// ────────────────────────────────────────────────
// 8. Project Filtering & Live Search
//    Filters project cards by tag and search text.
//    Shows an empty state when no results found.
// ────────────────────────────────────────────────
const projectCards = document.querySelectorAll(".project-card");
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("project-search");
const projectsGrid = document.getElementById("projects-grid");
const emptyState = document.getElementById("empty-state");
const clearSearchBtn = document.getElementById("clear-search-btn");

let activeFilter = "all";

// Filter by tag buttons
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Update active button style
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    activeFilter = btn.dataset.filter;
    applyFilters();
  });
});

// Live search
if (searchInput) {
  searchInput.addEventListener("input", () => {
    applyFilters();
  });
}

// Clear search button in empty state
if (clearSearchBtn) {
  clearSearchBtn.addEventListener("click", () => {
    if (searchInput) searchInput.value = "";
    filterBtns.forEach((b) => b.classList.remove("active"));
    filterBtns[0].classList.add("active");
    activeFilter = "all";
    applyFilters();
  });
}

/**
 * Apply both tag filter and search query to project cards.
 */
function applyFilters() {
  const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
  let visibleCount = 0;

  projectCards.forEach((card) => {
    const tags = card.dataset.tags || "";
    const title = card.querySelector(".card-title")?.textContent.toLowerCase() || "";
    const text = card.querySelector(".card-text")?.textContent.toLowerCase() || "";

    // Check tag filter
    const matchesTag = activeFilter === "all" || tags.includes(activeFilter);
    // Check search query
    const matchesSearch = !query || title.includes(query) || text.includes(query) || tags.toLowerCase().includes(query);

    if (matchesTag && matchesSearch) {
      card.classList.remove("card-hidden");
      card.style.position = "";
      card.style.visibility = "";
      visibleCount++;
    } else {
      card.classList.add("card-hidden");
    }
  });

  // Show or hide empty state
  if (emptyState) {
    emptyState.style.display = visibleCount === 0 ? "block" : "none";
  }
}

// ────────────────────────────────────────────────
// 9. Fun Fact – Public API (uselessfacts.jsph.pl)
//    Fetches a random fun fact and displays it.
//    Includes loading state and error handling.
// ────────────────────────────────────────────────
const funFactText = document.getElementById("fun-fact-text");
const funFactLoading = document.getElementById("fun-fact-loading");
const funFactError = document.getElementById("fun-fact-error");
const newFactBtn = document.getElementById("new-fact-btn");

async function fetchFunFact() {
  // Show loading state
  if (funFactLoading) funFactLoading.style.display = "flex";
  if (funFactText) funFactText.style.display = "none";
  if (funFactError) funFactError.style.display = "none";

  try {
    const response = await fetch("https://uselessfacts.jsph.pl/api/v2/facts/random?language=en");
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();

    // Display the fact
    if (funFactText) {
      funFactText.textContent = data.text;
      funFactText.style.display = "block";
      // Re-trigger animation
      funFactText.style.animation = "none";
      // force reflow
      funFactText.offsetHeight;
      funFactText.style.animation = "";
    }
  } catch (error) {
    console.error("Failed to fetch fun fact:", error);
    if (funFactError) {
      funFactError.style.display = "block";
      funFactError.textContent = "⚠️ Couldn't load a fun fact right now. Please try again later.";
    }
  } finally {
    if (funFactLoading) funFactLoading.style.display = "none";
  }
}

// Fetch on page load
fetchFunFact();

// Fetch new fact on button click
if (newFactBtn) {
  newFactBtn.addEventListener("click", fetchFunFact);
}

// ────────────────────────────────────────────────
// 10. Scroll-to-Top Button
//     Shows when user scrolls down, hides otherwise.
// ────────────────────────────────────────────────
if (scrollTopBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add("visible");
    } else {
      scrollTopBtn.classList.remove("visible");
    }
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ────────────────────────────────────────────────
// 11. Active Nav Link Highlighting on Scroll
//     Highlights the nav link for the section
//     currently in view.
// ────────────────────────────────────────────────
const sections = document.querySelectorAll("section[id], header[id]");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  },
  { threshold: 0.3, rootMargin: "-80px 0px -50% 0px" }
);

sections.forEach((section) => navObserver.observe(section));
