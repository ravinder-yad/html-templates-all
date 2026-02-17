/* Stride - Interactive Functionality */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Navbar Scroll Effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '15px 0';
            header.style.background = 'rgba(10, 11, 13, 0.95)';
            header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
        } else {
            header.style.padding = '20px 0';
            header.style.background = 'rgba(10, 11, 13, 0.8)';
            header.style.boxShadow = 'none';
        }
    });

    // 2. Entrance Animations (using simple CSS classes)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const entranceObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Initial load animations
    const heroElements = [
        '.collection-tag',
        '.main-title',
        '.description',
        '.hero-btns',
        '.hero-stats',
        '.visual-card'
    ];

    heroElements.forEach((selector, index) => {
        const el = document.querySelector(selector);
        if (el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `all 0.8s cubic-bezier(0.165, 0.84, 0.44, 1) ${index * 0.1}s`;

            setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, 100);
        }
    });

    // 3. Simple Mouse Parallax for Hero Image
    const heroVisual = document.querySelector('.hero-visual');
    const visualCard = document.querySelector('.visual-card');

    if (heroVisual && visualCard) {
        heroVisual.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { left, top, width, height } = heroVisual.getBoundingClientRect();

            const x = (clientX - left) / width - 0.5;
            const y = (clientY - top) / height - 0.5;

            visualCard.style.transform = `rotate(5deg) translate(${x * 20}px, ${y * 20}px)`;
        });

        heroVisual.addEventListener('mouseleave', () => {
            visualCard.style.transform = `rotate(5deg) translate(0, 0)`;
        });
    }

    // 4. Scroll Reveal for all sections
    const revealElements = document.querySelectorAll('.product-card, .cat-card, .info-item, .footer-grid > div');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.165, 0.84, 0.44, 1)';
        revealObserver.observe(el);
    });

    // 5. Cart Interaction Simulation (Global)
    const addToCartBtns = document.querySelectorAll('.btn-primary');
    const badge = document.querySelector('.cart-badge');

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (btn.innerText.toLowerCase().includes('add') || btn.innerText.toLowerCase().includes('buy') || btn.innerText.toLowerCase().includes('shop')) {
                e.preventDefault();
                let count = parseInt(badge.innerText);
                badge.innerText = count + 1;

                badge.style.transform = 'scale(1.5)';
                setTimeout(() => badge.style.transform = 'scale(1)', 200);
            }
        });
    });

});
