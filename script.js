// ===== DOM Elements =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const menuTabs = document.querySelectorAll('.menu-tab');
const menuCategories = document.querySelectorAll('.menu-category');
const statNumbers = document.querySelectorAll('.stat-number');
const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

// ===== Navbar Scroll Effect =====
let lastScrollY = 0;

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    if (scrollY > 80) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScrollY = scrollY;
});

// ===== Mobile Nav Toggle =====
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
});

// Close mobile menu on link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
    });
});

// ===== Active Nav Link on Scroll =====
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
    const scrollY = window.scrollY + 150;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// ===== Menu Tabs =====
menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const category = tab.dataset.category;

        // Update active tab
        menuTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // Update active category
        menuCategories.forEach(cat => cat.classList.remove('active'));
        document.getElementById(`cat-${category}`).classList.add('active');
    });
});

// ===== Counter Animation =====
let countersAnimated = false;

function animateCounters() {
    if (countersAnimated) return;

    statNumbers.forEach(num => {
        const target = parseInt(num.dataset.target);
        const duration = 2000;
        const startTime = performance.now();

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out cubic
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(easeOut * target);

            num.textContent = current.toLocaleString('tr-TR');

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                num.textContent = target.toLocaleString('tr-TR');
            }
        }

        requestAnimationFrame(updateCounter);
    });

    countersAnimated = true;
}

// ===== Scroll Reveal =====
function handleReveal() {
    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight * 0.85) {
            el.classList.add('revealed');
        }
    });

    // Check counters
    const statsSection = document.querySelector('.about-stats');
    if (statsSection) {
        const statsTop = statsSection.getBoundingClientRect().top;
        if (statsTop < window.innerHeight * 0.85) {
            animateCounters();
        }
    }
}

window.addEventListener('scroll', handleReveal);
window.addEventListener('load', handleReveal);

// ===== Smooth scroll for CTA =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== Parallax effect on hero =====
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero-bg img');
    const scrolled = window.scrollY;
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `scale(${1.05 + scrolled * 0.0002}) translateY(${scrolled * 0.3}px)`;
    }
});

// ===== Gallery lightbox effect (simple scale) =====
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        item.style.zIndex = '10';
        setTimeout(() => {
            item.style.zIndex = '';
        }, 600);
    });
});

console.log('☕ Kahve Durağı - Her yudumda bir hikaye');
