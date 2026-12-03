
/* =========================================================
   ALENA.DEV — Vanilla JavaScript interactions
   Beginner-friendly: each feature is kept in its own section.
   ========================================================= */

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

// Close the mobile menu after selecting a section.
navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Smooth scrolling for in-page links (CSS also provides smooth scrolling).
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Highlight the navigation item for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((item) => {
        item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach((section) => sectionObserver.observe(section));

// Reveal cards and headings as they enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

// Small typing animation in the hero.
const typingText = document.getElementById("typingText");
const phrases = ["a curious learner", "building my foundations", "exploring technology"];
let phraseIndex = 0;
let characterIndex = 0;
let deleting = false;

function typePhrase() {
  const currentPhrase = phrases[phraseIndex];
  typingText.textContent = currentPhrase.substring(0, characterIndex);

  if (!deleting && characterIndex < currentPhrase.length) {
    characterIndex++;
    setTimeout(typePhrase, 85);
  } else if (deleting && characterIndex > 0) {
    characterIndex--;
    setTimeout(typePhrase, 40);
  } else {
    deleting = !deleting;
    if (!deleting) phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(typePhrase, 850);
  }
}
typePhrase();

// Dark / light theme toggle. The choice stays for this browser session.
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const lightMode = document.body.classList.contains("light-theme");
  themeToggle.textContent = lightMode ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", lightMode ? "Switch to dark theme" : "Switch to light theme");
});

// Back-to-top button appears after scrolling.
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Certificate preview modal.
const certificateModal = document.getElementById("certificateModal");
const modalTitle = document.getElementById("modalTitle");
const modalContent = document.getElementById("modalContent");
const modalClose = document.getElementById("modalClose");

document.querySelectorAll(".certificate-button").forEach((button) => {
  button.addEventListener("click", () => {
    modalTitle.textContent = button.dataset.title || "Certificate preview";
    const imagePath = button.dataset.image;

    // Add an image path to data-image to display your real certificate.
    if (imagePath) {
      modalContent.innerHTML = "";
      const image = document.createElement("img");
      image.src = imagePath;
      image.alt = modalTitle.textContent;
      modalContent.appendChild(image);
    } else {
      modalContent.textContent = "Placeholder only — add your real certificate image path to this button's data-image attribute.";
    }
    certificateModal.classList.add("open");
    certificateModal.setAttribute("aria-hidden", "false");
  });
});

function closeCertificateModal() {
  certificateModal.classList.remove("open");
  certificateModal.setAttribute("aria-hidden", "true");
}
modalClose.addEventListener("click", closeCertificateModal);
certificateModal.querySelector("[data-close-modal]").addEventListener("click", closeCertificateModal);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCertificateModal();
});

// Contact form: validate fields, then prepare an email in the visitor's email app.
// This is NOT a backend and does not send or store messages.
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");
const contactEmail = "your.email@example.com"; // Replace with your real email address.

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !subject || !message) {
    showFeedback("Please complete all required fields.", "error");
    return;
  }
  if (!emailPattern.test(email)) {
    showFeedback("Please enter a valid email address.", "error");
    return;
  }

  showFeedback("Your details look good. Opening your email app…", "success");
  const mailSubject = encodeURIComponent(subject);
  const mailBody = encodeURIComponent(`From: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:${contactEmail}?subject=${mailSubject}&body=${mailBody}`;
});

function showFeedback(message, type) {
  formFeedback.textContent = message;
  formFeedback.className = `form-feedback ${type}`;
}

// Keep the footer year current.
document.getElementById("year").textContent = new Date().getFullYear();

// Demo project links should not jump to the top of the page.
document.querySelectorAll(".demo-link").forEach((link) => {
  if (link.getAttribute("href") === "#") {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      alert("Replace this placeholder with your actual project repository or live demo URL.");
    });
  }
});
