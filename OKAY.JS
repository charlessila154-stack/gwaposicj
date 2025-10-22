const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');

navToggle.addEventListener('click', () => nav.classList.toggle('show'));

document.querySelectorAll('.site-nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    nav.classList.remove('show');
  });
});

document.querySelector('.contact-form').addEventListener('submit', e => {
  e.preventDefault();
  alert('🚀 Message sent! I’ll reply soon.');
});
document.querySelectorAll('.site-nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    nav.classList.remove('show');
  });
});

// Smooth scroll for nav links
document.querySelectorAll('.site-nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    if (target) {
      const headerOffset = document.querySelector('.site-header').offsetHeight;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    
    // close nav on mobile
    document.querySelector('.site-nav').classList.remove('show');
  });
});
