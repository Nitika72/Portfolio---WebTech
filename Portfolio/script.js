// Typing Animation (Hero)
const typingText = document.getElementById('typing-text');
const heroText = "BTech CSE (AI & ML) | Hackathon Enthusiast | Community Builder";
let heroIndex = 0;

function typeHero() {
    if (heroIndex < heroText.length) {
        typingText.innerHTML += heroText.charAt(heroIndex);
        heroIndex++;
        setTimeout(typeHero, 80);
    }
}

// Start typing animation when page loads
window.addEventListener('load', () => {
    setTimeout(typeHero, 800);
});

// Scroll Reveal Animation
const sections = document.querySelectorAll('.section');

const revealSection = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
            observer.unobserve(entry.target);
        }
    });
};

const sectionObserver = new IntersectionObserver(revealSection, {
    root: null,
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
});

sections.forEach(section => {
    sectionObserver.observe(section);
});

// Dynamic About reveal and typing
const aboutSection = document.getElementById('about');
const aboutTextEl = document.getElementById('about-text');
const aboutFullText = aboutTextEl ? aboutTextEl.textContent.trim() : '';
let aboutTyped = false;

const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !aboutTyped) {
            // reveal paragraph with fade
            const aboutContent = document.querySelector('.about-content');
            if (aboutContent) aboutContent.classList.add('p-visible');
            // type the about text
            if (aboutTextEl) {
                aboutTextEl.textContent = '';
                let i = 0;
                const typer = () => {
                    if (i < aboutFullText.length) {
                        aboutTextEl.textContent += aboutFullText.charAt(i);
                        i++;
                        setTimeout(typer, 12);
                    }
                };
                typer();
            }
            aboutTyped = true;
            aboutObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

if (aboutSection) aboutObserver.observe(aboutSection);

// Hamburger Menu
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a nav link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active Navigation Link on Scroll
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Contact Form Handling
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Simple form handling - in a real scenario, you'd send this to a server
    alert('Thank you for your message! (This is a demo - no email sent)');
    contactForm.reset();
});

// Smooth scroll for navigation links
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

// (model-viewer integration removed)

// Lightweight model-viewer interactions (if present)
const charWrap = document.getElementById('char-model-wrapper');
const modelViewer = document.getElementById('char-model');
if (charWrap && modelViewer) {
    // add subtle breathing class
    charWrap.classList.add('breathe');

    // apply small camera nudges based on pointer for soft eye-follow
    const basePhi = 78;
    const baseRadius = 2.2;
    function applyOrbit(thetaDeg = 0, phiDeg = 0) {
        try { modelViewer.setAttribute('camera-orbit', `${thetaDeg}deg ${Math.max(40, Math.min(88, basePhi + phiDeg))}deg ${baseRadius}m`); } catch (e) {}
    }
    applyOrbit(0,0);

    let raf = null;
    charWrap.addEventListener('mousemove', (e) => {
        const rect = charWrap.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const theta = x * 10; const phi = -y * 6;
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => applyOrbit(theta, phi));
    });
    charWrap.addEventListener('mouseleave', () => applyOrbit(0,0));

    // hover brightens
    charWrap.addEventListener('mouseenter', () => charWrap.classList.add('smiling'));
    charWrap.addEventListener('mouseleave', () => charWrap.classList.remove('smiling'));

    // click: quick blink/wink fallback (CSS compress)
    charWrap.addEventListener('click', () => {
        charWrap.classList.add('blink');
        setTimeout(() => charWrap.classList.remove('blink'), 160);
    });

    // gentle random blink
    setInterval(() => {
        if (Math.random() > 0.72) {
            charWrap.classList.add('blink');
            setTimeout(() => charWrap.classList.remove('blink'), 140);
        }
    }, 3200);
}

// CSS avatar interactions (fallback / primary avatar)
const cssCharWrap = document.getElementById('character-3d');
const cssChar = cssCharWrap ? cssCharWrap.querySelector('.char') : null;
const leftEye = cssChar ? cssChar.querySelector('.eye-left') : null;
const rightEye = cssChar ? cssChar.querySelector('.eye-right') : null;
const mouth = cssChar ? cssChar.querySelector('.mouth') : null;

function cssBlink(oneEye) {
    if (oneEye) {
        oneEye.classList.add('blink');
        setTimeout(() => oneEye.classList.remove('blink'), 160);
        return;
    }
    if (!leftEye || !rightEye) return;
    leftEye.classList.add('blink');
    rightEye.classList.add('blink');
    setTimeout(() => {
        leftEye.classList.remove('blink');
        rightEye.classList.remove('blink');
    }, 160);
}

function setCssSmile(state) {
    if (!cssChar) return;
    if (state) cssChar.classList.add('smiling'); else cssChar.classList.remove('smiling');
    if (mouth) {
        if (state) mouth.classList.add('smile'); else mouth.classList.remove('smile');
    }
}

if (cssCharWrap && cssChar) {
    cssCharWrap.addEventListener('mouseenter', () => setCssSmile(true));
    cssCharWrap.addEventListener('mouseleave', () => setCssSmile(false));
    cssCharWrap.addEventListener('click', (e) => {
        // quick wink on click
        if (Math.random() > 0.4 && leftEye) {
            cssBlink(leftEye);
        } else {
            cssBlink();
        }
    });

    // random natural blink every 2.5-4s
    setInterval(() => {
        if (Math.random() > 0.65) cssBlink();
    }, 2800);

    // small head tilt while idle (tied to CSS breathing already present)
}

// Skill card expand/collapse + progress animation
const skillCards = document.querySelectorAll('.skill-card');
skillCards.forEach(card => {
    const progressEl = card.querySelector('.progress');
    const progValue = parseInt(card.getAttribute('data-progress') || '0', 10);

    function expand() {
        card.classList.toggle('expanded');
        const expanded = card.classList.contains('expanded');
        if (expanded) {
            // animate progress
            if (progressEl) {
                // small delay for smooth reveal
                setTimeout(() => { progressEl.style.width = progValue + '%'; }, 80);
            }
        } else {
            if (progressEl) progressEl.style.width = '0%';
        }
    }

    card.addEventListener('click', (e) => {
        // prevent clicks from nested controls causing unexpected toggles
        expand();
    });
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            expand();
        }
    });
});