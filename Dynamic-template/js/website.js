// website.js — converted from JSX/React to vanilla JS and made defensive
// Inject hero markup (was rendered via React previously). This will only run
// if an element with id="react-hero" exists.

document.addEventListener('DOMContentLoaded', function () {
    // --- Hero injection (replacement for the React component) ---
    const heroRoot = document.getElementById('react-hero');
    if (heroRoot) {
        heroRoot.innerHTML = `
            <div class="hero-animation">
                <div class="position-relative" style="height:400px;">
                    <div class="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center">
                        <div class="rounded-circle d-flex justify-content-center align-items-center hero-outer" style="width:300px;height:300px;">
                            <div  style="width:200px;height:200px;">
                                <div class="rounded-circle hero-inner" style="width:100px;height:100px;"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        const heroStyle = document.createElement('style');
        heroStyle.textContent = '' +
            '.hero-outer { background: radial-gradient(circle, rgba(0,243,255,0.1) 0%, rgba(179,0,255,0.05) 70%); border:2px solid rgba(0,243,255,0.3); box-shadow:0 0 50px rgba(0,243,255,0.2); animation:pulse 4s infinite alternate; }\\n' +
            '.hero-mid { background: radial-gradient(circle, rgba(179,0,255,0.1) 0%, rgba(0,243,255,0.05) 70%); border:1px solid rgba(179,0,255,0.3); animation:pulse 3s infinite alternate-reverse; }\\n' +
            '.hero-inner { background: linear-gradient(135deg, var(--neon-blue, #00f3ff), var(--neon-purple, #b300ff)); box-shadow:0 0 30px rgba(0,243,255,0.5); animation:rotate 10s infinite linear; }\\n\\n' +
            '@keyframes pulse{0%{transform:scale(1);opacity:0.7;}100%{transform:scale(1.05);opacity:1;}}\\n' +
            '@keyframes rotate{0%{transform:rotate(0deg);}100%{transform:rotate(360deg);}}\\n';
        document.head.appendChild(heroStyle);
    }

    // --- Floating shapes and cursor trail ---
    const cursor = document.getElementById('cursor-trail');
    const shapesContainer = document.getElementById('floating-shapes');

    if (shapesContainer) {
        for (let i = 0; i < 15; i++) {
            const shape = document.createElement('div');
            shape.classList.add('shape');
            const size = Math.random() * 100 + 50;
            shape.style.width = size + 'px';
            shape.style.height = size + 'px';
            shape.style.left = (Math.random() * 100) + '%';
            shape.style.animationDelay = (Math.random() * 20) + 's';
            shape.style.animationDuration = (Math.random() * 30 + 20) + 's';
            shapesContainer.appendChild(shape);
        }
    }

    // Global mousemove (only manipulates elements if present)
    document.addEventListener('mousemove', function (e) {
        if (cursor) {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        }

        // Create transient trail element appended to body
        const trail = document.createElement('div');
        trail.classList.add('trail');
        trail.style.left = e.clientX + 'px';
        trail.style.top = e.clientY + 'px';
        document.body.appendChild(trail);
        setTimeout(function () {
            if (trail && trail.parentNode) trail.parentNode.removeChild(trail);
        }, 1000);
    });

    // --- Stats counters ---
    function animateCounter(id, start, end, duration) {
        const obj = document.getElementById(id);
        if (!obj) return; // guard
        let startTime = null;
        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start);
            if (progress < 1) window.requestAnimationFrame(step);
        }
        window.requestAnimationFrame(step);
    }

    // Trigger counter animation when stats section is in view
    const statsSection = document.querySelector('.stats');
    if (statsSection && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCounter('clients-count', 0, 150, 2000);
                    animateCounter('projects-count', 0, 420, 2000);
                    animateCounter('team-count', 0, 50, 2000);
                    animateCounter('awards-count', 0, 25, 2000);
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        observer.observe(statsSection);
    }

    // --- Contact form submission (defensive) ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }

    // --- Navbar scroll effect (defensive) ---
(function () {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    const scrolledClass = 'scrolled';
    function onScroll() {
        if (window.scrollY > 100) navbar.classList.add(scrolledClass);
        else navbar.classList.remove(scrolledClass);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    // run once on load
    onScroll();
})();

    // --- Fade in on scroll ---
    const fadeElements = document.querySelectorAll('.fade-in-up');
    if (fadeElements.length && 'IntersectionObserver' in window) {
        const fadeObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = 1;
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        fadeElements.forEach(function (el) {
            el.style.opacity = 0;
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            fadeObserver.observe(el);
        });
    }
});
