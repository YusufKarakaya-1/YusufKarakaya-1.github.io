const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}


// Contact form: send in the background and show the result on the page
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  const button = contactForm.querySelector('button[type="submit"]');
  const status = contactForm.querySelector('.form-status');
  contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(contactForm));
    data.subject = `Website: ${data.reason} (${data.name})`;
    button.disabled = true;
    button.textContent = 'Sending…';
    status.className = 'form-status';
    status.textContent = '';
    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message);
      contactForm.reset();
      status.classList.add('is-ok');
      status.textContent = 'Thank you for your message. I will get back to you as soon as possible.';
    } catch (e) {
      status.classList.add('is-error');
      status.textContent = 'Sorry, your message could not be sent. Please try again in a moment.';
    }
    button.disabled = false;
    button.textContent = 'Send message';
  });
}


// Project videos: load and play only while visible
const videos = document.querySelectorAll('.autoplay-video');
if (videos.length && 'IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) target.play().catch(() => {});
      else target.pause();
    });
  }, { threshold: 0.4 });
  videos.forEach(v => observer.observe(v));
}
