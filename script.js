const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}


// Copy email (mailto links do nothing on computers without a mail app)
document.querySelectorAll('.copy-email').forEach(btn => {
  btn.addEventListener('click', async () => {
    const email = btn.dataset.email;
    const status = btn.parentElement.querySelector('.copy-status');
    try {
      await navigator.clipboard.writeText(email);
    } catch (e) {
      const t = document.createElement('textarea');
      t.value = email; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); } catch (_) {}
      t.remove();
    }
    btn.textContent = 'Copied ✓';
    if (status) status.textContent = 'Email address copied to clipboard';
    setTimeout(() => { btn.textContent = 'Copy email address'; if (status) status.textContent = ''; }, 2200);
  });
});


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
