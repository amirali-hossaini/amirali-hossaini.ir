(() => {
  const items = Array.from(document.querySelectorAll('.site-nav .nav-link[href^="#"]'))
    .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
    .filter(item => item.section);

  if (!items.length) return;

  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  const mobile = window.matchMedia('(max-width: 900px)');

  function setMenuOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    links.classList.toggle('is-open', open);
  }

  toggle.addEventListener('click', () => setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  links.addEventListener('click', event => {
    if (event.target.closest('a')) setMenuOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.site-nav')) setMenuOpen(false);
  });
  mobile.addEventListener('change', () => setMenuOpen(false));

  let scheduled = false;
  let activeLink;

  function updateActiveSection() {
    scheduled = false;
    document.querySelector('.site-nav').classList.toggle('is-scrolled', window.scrollY > 20);
    const marker = Math.min(window.innerHeight * 0.3, 200);
    let active = items[0];

    for (const item of items) {
      if (item.section.getBoundingClientRect().top <= marker) active = item;
    }

    if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      active = items[items.length - 1];
    }

    if (activeLink === active.link) return;
    activeLink = active.link;
    for (const { link } of items) {
      if (link === activeLink) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  function scheduleUpdate() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(updateActiveSection);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('load', scheduleUpdate);
  window.addEventListener('pageshow', scheduleUpdate);
  updateActiveSection();
})();
