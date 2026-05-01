document.addEventListener('DOMContentLoaded', () => {

const navbar = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
    } else {
    navbar.classList.remove('scrolled');
    }
});

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
    if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
    }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-up').forEach(el => fadeObserver.observe(el));

document.querySelectorAll('.stat-card, .journey-card').forEach((card, i) => {
    card.style.transitionDelay = `${(i % 3) * 0.15}s`;
});

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
    if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
    }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(el => counterObserver.observe(el));

function animateCounter(el) {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const duration = 2000; // ms
    const stepTime = 20; // ms
    const totalSteps = duration / stepTime;
    const stepValue = target / totalSteps;
    
    let current = 0;
    
    const timer = setInterval(() => {
    current += stepValue;
    
    if (current >= target) {
        current = target;
        clearInterval(timer);
    }
    
    let displayValue = '';
    if (suffix === 'K') {
        displayValue = (current / 1000).toFixed(current >= target ? 0 : 1);
    } else if (suffix === 'M') {
        displayValue = (current / 1000000).toFixed(current >= target ? 1 : 2);
    } else {
        displayValue = Math.floor(current);
    }
    
    el.textContent = displayValue + suffix;
    }, stepTime);
}

const amountBtns = document.querySelectorAll('.amount-btn');
amountBtns.forEach(btn => {
    btn.addEventListener('click', () => {
    amountBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
        });
    }
    });
});

});
