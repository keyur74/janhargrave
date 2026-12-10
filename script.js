document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('mobileToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileBackdrop = document.getElementById('mobileBackdrop');
  const mobileClose = document.getElementById('mobileClose');
  const header = document.getElementById('siteHeader');

  const setDrawer = (open) => {
    mobileNav?.classList.toggle('open', open);
    mobileBackdrop?.classList.toggle('open', open);
    toggle?.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => setDrawer(!mobileNav.classList.contains('open')));
    mobileClose?.addEventListener('click', () => setDrawer(false));
    mobileBackdrop?.addEventListener('click', () => setDrawer(false));
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawer(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) setDrawer(false);
    });
  }

  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  const janVideoBox = document.getElementById('janVideoBox');
  if (janVideoBox) {
    janVideoBox.addEventListener('click', () => {
      janVideoBox.innerHTML = '<iframe src="https://www.youtube.com/embed/22uo-5bKOrw?autoplay=1&rel=0" title="Jan Hargrave Keynote Video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    }, { once: true });
  }

  const bookingForm = document.getElementById('bookingForm');
  const formSuccess = document.getElementById('formSuccess');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (formSuccess) formSuccess.hidden = false;
      bookingForm.reset();
    });
  }

  const revealTargets = document.querySelectorAll('.section-head, .stat-item, .media-logo-card, .dark-card, .book-row, .testi-card');
  if ('IntersectionObserver' in window && revealTargets.length) {
    revealTargets.forEach((el) => {
      const siblings = Array.from(el.parentElement?.children || []);
      const idx = Math.max(0, siblings.indexOf(el));
      el.style.transitionDelay = `${Math.min(idx * 55, 220)}ms`;
      el.classList.add('reveal');
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' });
    revealTargets.forEach((el) => io.observe(el));
  }
});
