(() => {
  // Set this to your form service URL (Formspree, Getform, own API...). Left empty on purpose: no fake sending.
  const FORM_ENDPOINT = '';
  const d = document, root = d.documentElement;
  root.classList.add('js');
  d.getElementById('yr').textContent = new Date().getFullYear();

  // mobile menu
  const btn = d.querySelector('.menu-btn'), nav = d.getElementById('nav');
  const setMenu = o => { nav.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); btn.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); };
  btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => e.target.tagName === 'A' && setMenu(false));
  d.addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

  // hero frame follows the pointer slightly
  const hero = d.querySelector('.hero, .page-head'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (hero && !still) hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    root.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(2));
    root.style.setProperty('--my', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(2));
  });

  // scroll reveal
  const items = d.querySelectorAll('.section h2, .intro, .rows li, .slot, form, .links, .incl li, .cta .btn');
  items.forEach(el => el.classList.add('rv'));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  items.forEach(el => io.observe(el));

  // contact form
  const form = d.getElementById('form'), status = form && form.querySelector('.status');
  const fn = d.getElementById('formnote'); if (fn && FORM_ENDPOINT) fn.hidden = true;
  form && form.addEventListener('submit', async e => {
    e.preventDefault();
    let bad = null;
    form.querySelectorAll('[required]').forEach(f => {
      const ok = f.type === 'email' ? /^\S+@\S+\.\S+$/.test(f.value) : f.value.trim();
      f.setAttribute('aria-invalid', !ok);
      if (!ok && !bad) bad = f;
    });
    if (bad) { status.textContent = 'Please complete the highlighted fields.'; bad.focus(); return; }
    if (!FORM_ENDPOINT) { status.textContent = 'The form is not connected to a backend yet. Your message was not sent. Connect a form service via FORM_ENDPOINT in js/main.js.'; return; }
    try {
      const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      if (!res.ok) throw 0;
      form.reset(); status.textContent = 'Message sent. We will reply soon.';
    } catch { status.textContent = 'Sending failed. Please try again or use another contact link.'; }
  });

  // soft light reflection that follows the pointer across glass surfaces
  if (!still) d.addEventListener('pointermove', e => {
    const el = e.target.closest && e.target.closest('.cards li, .panel, .methods, .slot, .incl');
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--lx', (e.clientX - r.left) + 'px');
    el.style.setProperty('--ly', (e.clientY - r.top) + 'px');
  }, { passive: true });
})();
