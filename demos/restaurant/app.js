// Brasa & Sal — demo by Klaro
(() => {
  'use strict';

  const PHONE = '51999999999'; // +51 999 999 999

  // Year in footer
  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();

  // Sticky nav scrolled state
  const nav = document.getElementById('nav');
  const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
    mobileMenu.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => mobileMenu.classList.add('hidden'))
    );
  }

  // Generic WhatsApp links (hero + FAB)
  const baseMsg = 'Hola Brasa & Sal 👋 Me gustaría más información y reservar una mesa.';
  const baseLink = `https://wa.me/${PHONE}?text=${encodeURIComponent(baseMsg)}`;
  ['heroWhatsapp', 'fab'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) { el.href = baseLink; el.target = '_blank'; el.rel = 'noopener'; }
  });

  // Reservation form -> wa.me with prefilled details
  const form = document.getElementById('reservaForm');
  if (form) {
    // Default the date input to today
    const fecha = document.getElementById('fecha');
    if (fecha && !fecha.value) fecha.value = new Date().toISOString().slice(0, 10);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const get = (id) => (document.getElementById(id)?.value || '').trim();
      const nombre = get('nombre');
      const f = get('fecha');
      const hora = get('hora');
      const personas = get('personas');
      const whatsapp = get('whatsapp');

      let fechaFmt = f;
      try {
        fechaFmt = new Date(f + 'T00:00:00').toLocaleDateString('es-PE', {
          weekday: 'long', day: 'numeric', month: 'long',
        });
      } catch (_) {}

      const msg =
        `¡Hola Brasa & Sal! 🔥 Quiero reservar una mesa.%0A%0A` +
        `• Nombre: ${nombre}%0A` +
        `• Fecha: ${fechaFmt}%0A` +
        `• Hora: ${hora}%0A` +
        `• Personas: ${personas}%0A` +
        `• Mi WhatsApp: ${whatsapp}%0A%0A` +
        `¿Me confirman disponibilidad? ¡Gracias!`;

      window.open(`https://wa.me/${PHONE}?text=${msg}`, '_blank', 'noopener');
    });
  }

  // Scroll reveal via IntersectionObserver
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }
})();
