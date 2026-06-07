// Mobile Navigation Toggle
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// Close mobile menu when clicking on nav links
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});

// Navbar scroll effect
const navbar = document.getElementById("navbar");
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll <= 0) {
    navbar.style.boxShadow = "0 4px 20px rgba(139, 92, 246, 0.1)";
    navbar.style.background = "rgba(255, 255, 255, 0.7)";
  } else {
    navbar.style.boxShadow = "0 4px 20px rgba(139, 92, 246, 0.25)";
    navbar.style.background = "rgba(255, 255, 255, 0.9)";
  }

  lastScroll = currentScroll;
});

// Active navigation link on scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active");
    }
  });
});

// Typing animation
const typingText = document.querySelector(".typing-text");
const text = typingText.textContent;
typingText.textContent = "";
let i = 0;

function typeWriter() {
  if (i < text.length) {
    typingText.textContent += text.charAt(i);
    i++;
    setTimeout(typeWriter, 100);
  }
}

// Start typing animation when page loads
window.addEventListener("load", () => {
  setTimeout(typeWriter, 500);
});

// Contact Form Submission
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Get form values
  const formData = new FormData(contactForm);

  // Display success message (In production, you would send this to a server)
  alert("Thank you for your message! I will get back to you soon.");

  // Reset form
  contactForm.reset();
});

// Smooth scroll with offset for fixed navbar
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      const navbarHeight = navbar.offsetHeight;
      const targetPosition = target.offsetTop - navbarHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

// Scroll reveal animation
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Apply animation to elements
document
  .querySelectorAll(
    ".project-card, .skill-category, .achievement-card, .education-card",
  )
  .forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });

// Parallax effect for home section
const homeSection = document.querySelector(".home");
if (homeSection) {
  window.addEventListener("mousemove", (e) => {
    const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
    const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
    homeSection.style.backgroundPosition = `${50 + moveX}% ${50 + moveY}%`;
  });
}

// Add glow effect to cards on mouse move
const cards = document.querySelectorAll(
  ".project-card, .skill-category, .achievement-card, .education-card",
);
cards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  });
});

// Intersection observer for fade-in animations with delays
const fadeElements = document.querySelectorAll(
  ".project-card, .skill-category, .achievement-card, .about-text, .contact-content",
);
const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0) scale(1)";
        }, index * 100);
      }
    });
  },
  {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  },
);

fadeElements.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(50px) scale(0.95)";
  el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
  fadeObserver.observe(el);
});

// Active nav link smooth indicator
const navLinksContainer = document.querySelector(".nav-menu");
if (navLinksContainer && window.innerWidth > 768) {
  const indicator = document.createElement("div");
  indicator.className = "nav-indicator";
  navLinksContainer.appendChild(indicator);

  const updateIndicator = () => {
    const activeLink = document.querySelector(".nav-link.active");
    if (activeLink) {
      const rect = activeLink.getBoundingClientRect();
      const containerRect = navLinksContainer.getBoundingClientRect();
      indicator.style.width = `${rect.width}px`;
      indicator.style.left = `${rect.left - containerRect.left}px`;
    }
  };

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setTimeout(updateIndicator, 100);
    });
  });

  window.addEventListener("scroll", updateIndicator);
  updateIndicator();
}

// Create animated particles in home section
function createParticles() {
  const home = document.querySelector(".home");
  if (!home) return;

  const particlesContainer = document.createElement("div");
  particlesContainer.className = "particles";
  home.appendChild(particlesContainer);

  for (let i = 0; i < 50; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.animationDelay = Math.random() * 5 + "s";
    particle.style.animationDuration = Math.random() * 10 + 10 + "s";
    particlesContainer.appendChild(particle);
  }
}

createParticles();
