// // Lightweight Interactive JavaScript for Crave Landing Page

// // Smooth scroll for navigation links
// document.querySelectorAll('.menu a').forEach(link => {
//     link.addEventListener('click', (e) => {
//         e.preventDefault();
//         const target = document.querySelector(link.getAttribute('href'));
//         if (target) {
//             target.scrollIntoView({ behavior: 'smooth' });
//         }
//     });
// });

// // Interactive hero image rotation on click
// const heroImage = document.querySelector('.right img');
// let rotation = 0;
// heroImage?.addEventListener('click', () => {
//     rotation += 90;
//     heroImage.style.transform = `rotate(${rotation}deg)`;
//     heroImage.style.transition = 'transform 0.5s ease';
// });

// // Button hover effect
// const bookBtn = document.querySelector('.left a');
// bookBtn?.addEventListener('mouseenter', () => {
//     bookBtn.style.transform = 'scale(1.1)';
//     bookBtn.style.transition = 'transform 0.3s ease';
// });
// bookBtn?.addEventListener('mouseleave', () => {
//     bookBtn.style.transform = 'scale(1)';
// });

// // Scroll reveal animation
// const observer = new IntersectionObserver((entries) => {
//     entries.forEach(entry => {
//         if (entry.isIntersecting) {
//             entry.target.style.opacity = '1';
//             entry.target.style.transform = 'translateY(0)';
//         }
//     });
// });

// // Apply to elements
// document.querySelectorAll('.left, .right').forEach(el => {
//     el.style.opacity = '0';
//     el.style.transform = 'translateY(30px)';
//     el.style.transition = 'all 0.6s ease';
//     observer.observe(el);
// });

// // Active navigation highlighting
// window.addEventListener('scroll', () => {
//     const scrollPos = window.scrollY;
//     document.querySelectorAll('.menu a').forEach(link => {
//         link.classList.remove('active');
//         if (scrollPos < 500) {
//             document.querySelector('.menu a:first-child')?.classList.add('active');
//         }
//     });
// });
