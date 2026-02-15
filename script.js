// ===== Dark Mode Toggle =====
const html = document.documentElement;
const darkToggle = document.getElementById('darkToggle');
const darkToggleMobile = document.getElementById('darkToggleMobile');

function applyDarkMode(isDark) {
  if (isDark) {
    html.classList.add('dark');
  } else {
    html.classList.remove('dark');
  }
  localStorage.setItem('darkMode', isDark ? 'true' : 'false');
}

function toggleDarkMode() {
  applyDarkMode(!html.classList.contains('dark'));
}

// Initialize dark mode from localStorage or system preference
const savedMode = localStorage.getItem('darkMode');
if (savedMode === 'true') {
  applyDarkMode(true);
} else if (savedMode === null && window.matchMedia('(prefers-color-scheme: dark)').matches) {
  applyDarkMode(true);
}

darkToggle.addEventListener('click', toggleDarkMode);
darkToggleMobile.addEventListener('click', toggleDarkMode);

// ===== Mobile Menu =====
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const menuOpen = document.getElementById('menuOpen');
const menuClose = document.getElementById('menuClose');

mobileMenuBtn.addEventListener('click', () => {
  const isOpen = !mobileMenu.classList.contains('hidden');
  mobileMenu.classList.toggle('hidden');
  menuOpen.classList.toggle('hidden');
  menuClose.classList.toggle('hidden');
});

// Close mobile menu when a link is clicked
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuOpen.classList.remove('hidden');
    menuClose.classList.add('hidden');
  });
});

// ===== Navbar Background on Scroll =====
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('navbar-scrolled');
  } else {
    navbar.classList.remove('navbar-scrolled');
  }
});

// ===== Section Fade-in Animation (Intersection Observer) =====
const sections = document.querySelectorAll('.section-animate');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

sections.forEach(section => observer.observe(section));

// ===== Contact Form (Demo) =====
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  alert(`감사합니다, ${name}님! 메시지가 전송되었습니다. (데모)`);
  contactForm.reset();
});
