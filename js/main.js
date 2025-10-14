/**
 * Baufinanzierung Website - Main JavaScript
 * Handles all interactive functionality
 */

// ===================================
// Mobile Menu Toggle
// ===================================

const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (mobileMenuToggle && navLinks) {
  mobileMenuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    mobileMenuToggle.classList.toggle("active");

    // Animate hamburger icon
    const spans = mobileMenuToggle.querySelectorAll("span");
    if (mobileMenuToggle.classList.contains("active")) {
      spans[0].style.transform = "rotate(45deg) translateY(10px)";
      spans[1].style.opacity = "0";
      spans[2].style.transform = "rotate(-45deg) translateY(-10px)";
    } else {
      spans[0].style.transform = "none";
      spans[1].style.opacity = "1";
      spans[2].style.transform = "none";
    }
  });
}

// Close mobile menu when clicking on a link
const navLinkItems = document.querySelectorAll(".nav-links a");
navLinkItems.forEach((link) => {
  link.addEventListener("click", () => {
    if (navLinks && navLinks.classList.contains("active")) {
      navLinks.classList.remove("active");
      if (mobileMenuToggle) {
        mobileMenuToggle.classList.remove("active");

        const spans = mobileMenuToggle.querySelectorAll("span");
        spans[0].style.transform = "none";
        spans[1].style.opacity = "1";
        spans[2].style.transform = "none";
      }
    }
  });
});

// ===================================
// Smooth Scrolling for Anchor Links
// ===================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");

    // Skip empty anchors
    if (href === "#" || href === "#!") {
      e.preventDefault();
      return;
    }

    const target = document.querySelector(href);

    if (target) {
      e.preventDefault();

      const navbar =
        document.querySelector(".navbar") || document.querySelector("nav");
      const navbarHeight = navbar ? navbar.offsetHeight : 80;
      const targetPosition =
        target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

// ===================================
// Scroll to Top Button
// ===================================

const scrollToTopBtn = document.getElementById("scrollToTop");

if (scrollToTopBtn) {
  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      scrollToTopBtn.classList.add("visible");
    } else {
      scrollToTopBtn.classList.remove("visible");
    }
  });

  scrollToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// ===================================
// Navbar Background on Scroll
// ===================================

const navbar =
  document.querySelector(".navbar") || document.querySelector("nav");
let lastScrollTop = 0;

if (navbar) {
  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Add shadow when scrolled
    if (scrollTop > 50) {
      navbar.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.15)";
    } else {
      navbar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
    }

    lastScrollTop = scrollTop;
  });
}

// ===================================
// Form Validation & Submission
// ===================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(contactForm);
    const data = {};

    formData.forEach((value, key) => {
      data[key] = value;
    });

    // Basic validation
    if (!data.name || !data.email || !data.message) {
      showNotification("Bitte füllen Sie alle Pflichtfelder aus.", "error");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      showNotification(
        "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
        "error"
      );
      return;
    }

    // Privacy checkbox validation
    if (!data.privacy) {
      showNotification(
        "Bitte akzeptieren Sie die Datenschutzerklärung.",
        "error"
      );
      return;
    }

    // Simulate form submission
    showNotification(
      "Vielen Dank für Ihre Nachricht! Wir melden uns innerhalb von 24 Stunden bei Ihnen.",
      "success"
    );

    // Reset form
    contactForm.reset();
  });
}

// ===================================
// Notification System
// ===================================

function showNotification(message, type = "info") {
  // Remove existing notification if any
  const existingNotification = document.querySelector(".notification");
  if (existingNotification) {
    existingNotification.remove();
  }

  // Create notification element
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.textContent = message;

  // Add styles
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        padding: 1rem 1.5rem;
        background-color: ${
          type === "success" ? "#666" : type === "error" ? "#999" : "#333"
        };
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        max-width: 400px;
        font-weight: 500;
    `;

  document.body.appendChild(notification);

  // Auto remove after 5 seconds
  setTimeout(() => {
    notification.style.animation = "slideOutRight 0.3s ease-out";
    setTimeout(() => {
      if (notification.parentNode) {
        notification.remove();
      }
    }, 300);
  }, 5000);
}

// Add notification animations to CSS dynamically
if (!document.querySelector("#notification-styles")) {
  const style = document.createElement("style");
  style.id = "notification-styles";
  style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
  document.head.appendChild(style);
}

// ===================================
// Project Cards - Minimalist Flip
// ===================================

(() => {
  const cards = document.querySelectorAll(".project-card");
  const contactSection = document.getElementById("contact");
  const projectSelect = document.getElementById("project");

  // Add CSS for flip functionality
  if (!document.querySelector("#project-card-styles")) {
    const style = document.createElement("style");
    style.id = "project-card-styles";
    style.textContent = `
            :root {
                --card-bg: #ffffff;
                --card-border: #e0e0e0;
                --card-shadow: rgba(0, 0, 0, 0.1);
                --icon-gray: #666666;
                --text-gray: #333333;
                --text-light-gray: #777777;
            }
            
            .projects-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 1rem;
                margin-bottom: 2rem;
            }
            
            @media (max-width: 1024px) {
                .projects-grid { grid-template-columns: repeat(2, 1fr); }
            }
            
            @media (max-width: 640px) {
                .projects-grid { grid-template-columns: 1fr; }
            }
            
            .project-card {
                background: var(--card-bg);
                border: 1px solid var(--card-border);
                border-radius: 8px;
                cursor: pointer;
                transition: transform 0.2s ease, box-shadow 0.2s ease;
                transform: scale(0.90);
                min-height: 150px;
                position: relative;
                role: button;
                tabindex: 0;
            }
            
            .project-card:focus {
                outline: 2px solid var(--icon-gray);
                outline-offset: 2px;
            }
            
            .flip-card {
                height: 100%;
            }
            
            .flip-inner {
                position: relative;
                width: 100%;
                height: 100%;
                transform-style: preserve-3d;
                transition: transform 0.4s ease;
                min-height: 150px;
            }
            
            .flip-inner.is-flipped {
                transform: rotateY(180deg);
            }
            
            .flip-front,
            .flip-back {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                backface-visibility: hidden;
                border-radius: 8px;
                padding: 1rem;
                min-height: 150px;
                display: flex;
                flex-direction: column;
                justify-content: center;
            }
            
            .flip-front {
                background: var(--card-bg);
                align-items: center;
                text-align: center;
            }
            
            .flip-back {
                background: var(--card-bg);
                border: 1px solid var(--card-border);
                transform: rotateY(180deg);
                text-align: left;
                position: relative;
            }
            
            .project-icon {
                width: 48px;
                height: 48px;
                display: flex;
                align-items: center;
                justify-content: center;
                margin-bottom: 0.5rem;
            }
            
            .project-icon svg {
                stroke: var(--icon-gray);
            }
            
            .project-card h4 {
                font-size: 1rem;
                color: var(--text-gray);
                font-weight: 600;
                margin: 0;
            }
            
            .flip-back h5 {
                font-size: 1rem;
                color: var(--text-gray);
                margin: 0 0 0.5rem 0;
                font-weight: 600;
            }
            
            .flip-back p {
                color: var(--text-light-gray);
                font-size: 0.9rem;
                line-height: 1.4;
                margin: 0 0 0.5rem 0;
            }
            
            .card-close {
                position: absolute;
                top: 8px;
                right: 8px;
                width: 24px;
                height: 24px;
                border: none;
                background: transparent;
                color: var(--icon-gray);
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                font-size: 14px;
                transition: background-color 0.2s ease;
            }
            
            .card-close:hover,
            .card-close:focus {
                background-color: #f0f0f0;
            }
            
            .project-card.is-open {
                z-index: 10;
            }
        `;
    document.head.appendChild(style);
  }

  // Project details data
  const projectDetails = {
    "Haus oder Wohnung kaufen":
      "Individuelle Finanzierungslösungen für den Immobilienkauf mit flexiblen Konditionen.",
    "Neubau finanzieren":
      "Begleitung vom ersten Spatenstich bis zum Einzug mit optimaler Baufinanzierung.",
    Anschlussfinanzierung:
      "Günstige Konditionen für die Zeit nach Ihrer aktuellen Zinsbindung.",
    "Grundstück kaufen":
      "Finanzierung Ihres Baugrundstücks als Basis für Ihr Traumhaus.",
    Kapitalbeschaffung:
      "Flexible Finanzierungsmöglichkeiten für Ihre verschiedenen Vorhaben.",
    "Immobilie sanieren":
      "Modernisierungsfinanzierung zur Wertsteigerung Ihrer Immobilie.",
  };

  // Initialize cards
  cards.forEach((card, index) => {
    const titleEl = card.querySelector("h4");
    const title = titleEl ? titleEl.textContent.trim() : "";
    const description =
      projectDetails[title] || "Detaillierte Informationen zu diesem Projekt.";

    // Set accessibility attributes
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `${title} - Klicken für Details`);

    // Create flip structure if it doesn't exist
    if (!card.querySelector(".flip-inner")) {
      const originalContent = card.innerHTML;

      card.innerHTML = `
                <div class="flip-card">
                    <div class="flip-inner">
                        <div class="flip-front">
                            ${originalContent}
                        </div>
                        <div class="flip-back">
                            <button class="card-close" aria-label="Schließen">×</button>
                            <h5>${title}</h5>
                            <p>${description}</p>
                        </div>
                    </div>
                </div>
            `;
    }

    // Handle card interactions
    card.addEventListener("click", (e) => {
      if (e.target.closest(".card-close")) {
        closeCard(card);
        e.stopPropagation();
        return;
      }

      toggleCard(card);
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleCard(card);
      } else if (e.key === "Escape") {
        closeCard(card);
      }
    });
  });

  function toggleCard(card) {
    const flipInner = card.querySelector(".flip-inner");
    const isOpen = card.classList.contains("is-open");

    if (isOpen) {
      closeCard(card);
    } else {
      openCard(card);
    }
  }

  function openCard(card) {
    // Close other open cards
    cards.forEach((c) => {
      if (c !== card) closeCard(c);
    });

    const flipInner = card.querySelector(".flip-inner");
    card.classList.add("is-open");
    flipInner.classList.add("is-flipped");
  }

  function closeCard(card) {
    const flipInner = card.querySelector(".flip-inner");
    card.classList.remove("is-open");
    flipInner.classList.remove("is-flipped");
  }

  // Close cards when clicking outside or pressing Escape
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".project-card")) {
      cards.forEach(closeCard);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      cards.forEach(closeCard);
    }
  });
})();

// ===================================
// Button Ripple Effect
// ===================================

document.addEventListener("click", function (e) {
  if (
    e.target.matches(".btn--whatsapp, .btn--calendly") ||
    e.target.closest(".btn--whatsapp, .btn--calendly")
  ) {
    const button = e.target.matches(".btn--whatsapp, .btn--calendly")
      ? e.target
      : e.target.closest(".btn--whatsapp, .btn--calendly");
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = x + "px";
    ripple.style.top = y + "px";

    button.appendChild(ripple);

    ripple.addEventListener("animationend", () => {
      ripple.remove();
    });
  }
});

// ===================================
// Console Welcome Message
// ===================================

console.log(
  "%c🏠 Willkommen bei Finanzokal!",
  "color: #333; font-size: 20px; font-weight: bold;"
);
console.log(
  "%cWir helfen Ihnen bei Ihrer Baufinanzierung.",
  "color: #666; font-size: 14px;"
);

// ===================================
// Accessibility Enhancements
// ===================================

document.addEventListener("keydown", (e) => {
  // ESC key closes mobile menu
  if (e.key === "Escape" && navLinks && navLinks.classList.contains("active")) {
    navLinks.classList.remove("active");
    if (mobileMenuToggle) {
      mobileMenuToggle.classList.remove("active");
    }
  }
});

// Focus trap for mobile menu
if (mobileMenuToggle && navLinks) {
  navLinks.addEventListener("keydown", (e) => {
    if (e.key === "Tab" && navLinks.classList.contains("active")) {
      const focusableElements = navLinks.querySelectorAll("a");
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  });
}

// ===================================
// Initialize on DOM Ready
// ===================================

document.addEventListener("DOMContentLoaded", () => {
  console.log("Website initialized successfully!");

  // Add loaded class to body
  document.body.classList.add("loaded");

  // Hero section entrance animation enhancement
  const heroOverlay = document.querySelector(".hero-overlay");
  const heroTextBox = document.querySelector(".hero-text-box");
  const heroImage = document.querySelector(".hero-image");

  // Ensure hero elements are ready for animation
  if (heroTextBox && heroImage) {
    // Trigger animations after a short delay to ensure everything is loaded
    setTimeout(() => {
      heroTextBox.style.animationPlayState = "running";
      heroImage.style.animationPlayState = "running";

      // Remove overlay after animations complete
      if (heroOverlay) {
        setTimeout(() => {
          heroOverlay.style.pointerEvents = "none";
        }, 1500);
      }
    }, 100);
  }

  // Preload critical hero image
  const heroImageEl = document.querySelector(".hero-image img");
  if (heroImageEl && !heroImageEl.complete) {
    heroImageEl.addEventListener("load", () => {
      heroImageEl.style.opacity = "1";
    });
  }
});


// Scroll to top button visibility + smooth scroll
const scrollBtn = document.getElementById("scrollToTop");
window.addEventListener("scroll", () => {
  scrollBtn.style.display = window.scrollY > 300 ? "flex" : "none";
});
scrollBtn.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" })
);

// ===================================
// Button Clicked Feedback State
// ===================================

document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(
    "button, .cta-button, .btn, .nav-cta"
  );

  buttons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      // Add clicked class for visual feedback
      btn.classList.add("clicked");

      // Remove clicked class after 400ms
      setTimeout(() => {
        btn.classList.remove("clicked");
      }, 400);
    });
  });
});

// ===================================
// Smooth Scroll Enhancement
// ===================================

// Enhanced smooth scrolling for internal links
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");

      if (href === "#" || href === "#!") return;

      const target = document.querySelector(href);

      if (target) {
        e.preventDefault();

        const offsetTop = target.offsetTop - 80; // Account for fixed header

        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  });
});
