// Scroll Animation Trigger
const elements = document.querySelectorAll('.fade-in, .animate-on-scroll, .section-title');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

elements.forEach(el => observer.observe(el));

// Product Search Filter
const searchInput = document.getElementById('searchInput');
const productGrid = document.getElementById('productGrid');
const cards = productGrid.querySelectorAll('.card');

searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    cards.forEach(card => {
        const name = card.getAttribute('data-name').toLowerCase();
        card.style.display = name.includes(query) ? 'block' : 'none';
    });
});

// Smooth Scroll for Navigation
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});