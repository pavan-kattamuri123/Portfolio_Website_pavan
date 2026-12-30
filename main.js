/* ====== main.js — Portfolio Interactions ====== */

/* ============================================================
   1. NAVBAR — Scroll effect & active link highlighting
   ============================================================ */
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  // Scrolled class
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Hide scroll indicator when scrolled
  const scrollIndicator = document.getElementById('scroll-indicator');
  if (scrollIndicator) {
    scrollIndicator.style.opacity = window.scrollY > 80 ? '0' : '0.5';
  }

  // Active nav link highlight
  let currentSection = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
});

/* ============================================================
   2. MOBILE HAMBURGER MENU
   ============================================================ */
const hamburger = document.getElementById('hamburger');
const navLinksContainer = document.getElementById('nav-links');
const mobileOverlay = document.getElementById('mobile-overlay');

function toggleMenu(state) {
  const isOpen = state !== undefined ? state : !hamburger.classList.contains('open');
  hamburger.classList.toggle('open', isOpen);
  navLinksContainer.classList.toggle('open', isOpen);
  mobileOverlay.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

hamburger.addEventListener('click', () => toggleMenu());
mobileOverlay.addEventListener('click', () => toggleMenu(false));

navLinksContainer.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => toggleMenu(false));
});

/* ============================================================
   3. TYPING ANIMATION
   ============================================================ */
const typingEl = document.getElementById('typing-text');
const phrases = [
  'Java Full Stack Developer',
  'Spring Boot Developer',
  'REST API Developer',
  'Java Problem Solver',
  'AI/ML Enthusiast',
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeLoop() {
  const current = phrases[phraseIndex];

  if (isDeleting) {
    typingEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 55;
  } else {
    typingEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 100;
  }

  if (!isDeleting && charIndex === current.length) {
    isDeleting = true;
    typingSpeed = 1800; // pause before deleting
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typingSpeed = 400; // pause before next phrase
  }

  setTimeout(typeLoop, typingSpeed);
}

// Start typing after a short delay
setTimeout(typeLoop, 800);

/* ============================================================
   4. SCROLL REVEAL ANIMATION (IntersectionObserver)
   ============================================================ */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Staggered delay for sibling elements in a grid
      const siblings = entry.target.parentElement.querySelectorAll('.reveal');
      let delay = 0;
      siblings.forEach((sib, i) => {
        if (sib === entry.target) delay = i * 60;
      });

      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);

      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

/* ============================================================
   5. SKILL TAB SWITCHER
   ============================================================ */
const skillTabs = document.querySelectorAll('.skill-tab');
const skillGroups = document.querySelectorAll('.skill-group');

skillTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;

    skillTabs.forEach(t => t.classList.remove('active'));
    skillGroups.forEach(g => g.classList.remove('active'));

    tab.classList.add('active');
    const targetGroup = document.getElementById(`tab-content-${target}`);
    if (targetGroup) {
      targetGroup.classList.add('active');
      // Re-trigger reveal for newly shown items
      targetGroup.querySelectorAll('.reveal').forEach((el, i) => {
        el.classList.remove('visible');
        setTimeout(() => el.classList.add('visible'), i * 60);
      });
    }
  });
});

// Trigger initial tab reveals
document.querySelectorAll('#tab-content-frontend .reveal').forEach((el, i) => {
  setTimeout(() => el.classList.add('visible'), 800 + i * 80);
});

/* ============================================================
   6. CONTACT FORM (Google Sheets & Mailto Fallback)
   ============================================================ */
// Set your Google Sheets Apps Script Web App URL below to store submissions automatically:
const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbyBGarniTtGtTouQlFeZhr34RooHXVlWxoBMi67A4_dPviaXIxqVjRstg8hJ-V4jNh2aw/exec';

const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

function triggerMailto(name, email, subject, message) {
  const mailtoLink = `mailto:kattamuripavankumar1@gmail.com?subject=${encodeURIComponent(subject + ' — from ' + name)}&body=${encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + message)}`;
  window.location.href = mailtoLink;
  formStatus.textContent = '✅ Opening your email client...';
  formStatus.style.color = 'var(--accent)';
  contactForm.reset();
  setTimeout(() => { formStatus.textContent = ''; }, 5000);
}

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const subject = document.getElementById('form-subject').value.trim() || 'Portfolio Inquiry';
    const message = document.getElementById('form-message').value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = '⚠️ Please fill in all required fields.';
      formStatus.style.color = '#ff6b6b';
      return;
    }

    if (GOOGLE_SHEET_URL) {
      formStatus.textContent = '⚡ Sending message...';
      formStatus.style.color = 'var(--text-secondary)';

      const formData = new URLSearchParams(new FormData(contactForm));

      fetch(GOOGLE_SHEET_URL, {
        method: 'POST',
        body: formData,
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      })
        .then(response => {
          formStatus.textContent = '✅ Message sent successfully!';
          formStatus.style.color = 'var(--accent)';
          contactForm.reset();
          setTimeout(() => { formStatus.textContent = ''; }, 5000);
        })
        .catch(error => {
          console.error('Error submitting form to Google Sheets:', error);
          // Fallback to mailto if fetch fails
          triggerMailto(name, email, subject, message);
        });
    } else {
      triggerMailto(name, email, subject, message);
    }
  });
}

/* ============================================================
   7. SMOOTH SCROLL for all anchor links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ============================================================
   8. NAV LINK smooth scroll
   ============================================================ */
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ============================================================
   9. PROFILE IMAGE — replace placeholder with user's uploaded photo
   ============================================================ */
// The profile image (avatar.png) should be in the same folder.
// If avatar.png fails to load, show initials fallback
const profileImg = document.getElementById('profile-img');
if (profileImg) {
  profileImg.addEventListener('error', () => {
    // Replace broken image with styled initials
    const wrapper = profileImg.parentElement;
    profileImg.style.display = 'none';
    const fallback = document.createElement('div');
    fallback.style.cssText = `
      width: 100%; height: 100%; border-radius: 50%;
      background: linear-gradient(135deg, #0e1018, #1a2040);
      display: flex; align-items: center; justify-content: center;
      font-size: 4rem; font-weight: 900; color: #00f0d1;
      font-family: 'Outfit', sans-serif;
    `;
    fallback.textContent = 'PK';
    wrapper.appendChild(fallback);
  });
}

/* ============================================================
   10. PARTICLE / GLOW DOTS background effect (Hero)
   ============================================================ */
function createParticles() {
  const hero = document.getElementById('home');
  if (!hero) return;

  for (let i = 0; i < 18; i++) {
    const dot = document.createElement('div');
    const size = Math.random() * 3 + 1;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const delay = Math.random() * 6;
    const duration = Math.random() * 4 + 4;
    const opacity = Math.random() * 0.5 + 0.1;

    dot.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}%;
      top: ${y}%;
      background: #00f0d1;
      border-radius: 50%;
      pointer-events: none;
      z-index: 0;
      opacity: ${opacity};
      animation: floatDot ${duration}s ease-in-out ${delay}s infinite alternate;
      box-shadow: 0 0 ${size * 4}px rgba(0, 240, 209, 0.6);
    `;
    hero.appendChild(dot);
  }

  // Add keyframe for floatDot
  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatDot {
      from { transform: translateY(0px) scale(1); opacity: var(--op, 0.3); }
      to { transform: translateY(-20px) scale(1.4); opacity: 0.05; }
    }
  `;
  document.head.appendChild(style);
}

createParticles();

/* ============================================================
   11. PAGE LOAD entrance animation
   ============================================================ */
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});
