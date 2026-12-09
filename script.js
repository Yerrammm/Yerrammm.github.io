const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open menu");
    });
  });
}

const sections = document.querySelectorAll("main section[id]");
const sectionLinks = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", active);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  sections.forEach((section) => observer.observe(section));
}

// Copy the LinkedIn-ready professional summary.
const copySummaryButton = document.getElementById("copy-summary");
const summaryText = document.getElementById("linkedin-summary-text");
if (copySummaryButton && summaryText) {
  copySummaryButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(summaryText.innerText.trim());
      copySummaryButton.textContent = "Copied";
      window.setTimeout(() => { copySummaryButton.textContent = "Copy summary"; }, 1800);
    } catch {
      copySummaryButton.textContent = "Select text to copy";
    }
  });
}

// Accessible dark/light theme toggle.
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle?.querySelector(".theme-icon");
const themeLabel = themeToggle?.querySelector(".theme-label");
const savedTheme = localStorage.getItem("portfolio-theme");
const initialTheme = savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light";
document.documentElement.setAttribute("data-theme", initialTheme);
function updateThemeControl() {
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
  }
  if (themeIcon) themeIcon.textContent = isLight ? "☾" : "☼";
  if (themeLabel) themeLabel.textContent = isLight ? "Dark mode" : "Light mode";
}
updateThemeControl();
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
    updateThemeControl();
  });
}
