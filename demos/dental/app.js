/* Sonrisa Dental Studio — Klaro demo
   Conversion-first: every path leads to a WhatsApp booking. */

const WA_NUMBER = '51999999999'; // +51 999 999 999
const waLink = (msg) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

/* ---------- Data ---------- */
const SERVICES = [
  { icon: '🪥', name: 'Limpieza dental', desc: 'Profilaxis profesional y eliminación de sarro.', price: 'S/ 80' },
  { icon: '✨', name: 'Blanqueamiento', desc: 'Hasta 6 tonos más blanco en una sesión.', price: 'S/ 350' },
  { icon: '😬', name: 'Ortodoncia', desc: 'Brackets y alineadores invisibles.', price: 'S/ 1,200' },
  { icon: '🦷', name: 'Implantes', desc: 'Reemplazo permanente y natural de piezas.', price: 'S/ 2,500' },
  { icon: '💎', name: 'Diseño de sonrisa', desc: 'Carillas y rehabilitación estética integral.', price: 'S/ 900' },
  { icon: '🩹', name: 'Endodoncia', desc: 'Tratamiento de conducto sin dolor.', price: 'S/ 400' },
];

const TEAM = [
  { name: 'Dra. Camila Rojas', role: 'Directora · Ortodoncia', img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80' },
  { name: 'Dr. Andrés Vega', role: 'Implantología', img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=500&q=80' },
  { name: 'Dra. Lucía Mendoza', role: 'Estética dental', img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=500&q=80' },
];

const REVIEWS = [
  { name: 'Patricia G.', text: 'Me hicieron blanqueamiento y quedé fascinada. Ambiente súper limpio y trato cálido.', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80' },
  { name: 'Jorge M.', text: 'Tenía pánico al dentista y aquí lo perdí. Profesionales y sin dolor. 100% recomendados.', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80' },
  { name: 'Andrea L.', text: 'Mi ortodoncia invisible va perfecta. Agendar por WhatsApp fue rapidísimo.', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80' },
];

const FAQS = [
  { q: '¿Atienden seguros y EPS?', a: 'Sí. Trabajamos con Pacífico, Rímac, Mapfre y La Positiva. Tráenos tu carta de garantía o consúltanos por WhatsApp.' },
  { q: '¿Tienen financiamiento?', a: 'Ofrecemos planes de pago en cuotas sin intereses para tratamientos de ortodoncia, implantes y diseño de sonrisa.' },
  { q: '¿Cómo es la primera visita?', a: 'Incluye evaluación completa, diagnóstico digital y un plan de tratamiento personalizado con precios claros, sin compromiso.' },
  { q: '¿Atienden urgencias?', a: 'Sí, reservamos cupos diarios para urgencias. Escríbenos por WhatsApp y te damos la cita más próxima disponible.' },
];

/* ---------- Render ---------- */
function renderServices() {
  document.getElementById('servicesGrid').innerHTML = SERVICES.map((s) => `
    <article class="group rounded-3xl bg-white p-7 ring-1 ring-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition">
      <div class="h-12 w-12 rounded-2xl bg-teal-50 text-2xl flex items-center justify-center">${s.icon}</div>
      <h3 class="mt-5 font-display text-xl text-slate-900">${s.name}</h3>
      <p class="mt-2 text-sm text-slate-600">${s.desc}</p>
      <div class="mt-5 flex items-center justify-between">
        <span class="text-sm text-slate-400">desde <span class="font-semibold text-teal-600 text-base">${s.price}</span></span>
        <a href="${waLink('Hola, quiero información sobre ' + s.name + ' 🦷')}" target="_blank" rel="noopener"
           class="text-sm font-semibold text-teal-600 group-hover:underline">Agendar →</a>
      </div>
    </article>`).join('');
}

function renderTeam() {
  document.getElementById('teamGrid').innerHTML = TEAM.map((t) => `
    <article class="rounded-3xl bg-white overflow-hidden ring-1 ring-slate-100 shadow-sm">
      <img src="${t.img}" alt="${t.name}" loading="lazy" class="h-64 w-full object-cover" />
      <div class="p-6">
        <h3 class="font-display text-lg text-slate-900">${t.name}</h3>
        <p class="text-sm text-teal-600 font-medium mt-1">${t.role}</p>
      </div>
    </article>`).join('');
}

function renderReviews() {
  document.getElementById('reviewsGrid').innerHTML = REVIEWS.map((r) => `
    <article class="rounded-3xl bg-white p-7 ring-1 ring-slate-100 shadow-sm">
      <div class="text-amber-400 text-lg">★★★★★</div>
      <p class="mt-4 text-slate-700">“${r.text}”</p>
      <div class="mt-6 flex items-center gap-3">
        <img src="${r.img}" alt="${r.name}" loading="lazy" class="h-11 w-11 rounded-full object-cover" />
        <p class="font-semibold text-slate-800 text-sm">${r.name}</p>
      </div>
    </article>`).join('');
}

function renderFaqs() {
  document.getElementById('faqList').innerHTML = FAQS.map((f) => `
    <div class="faq-item rounded-2xl bg-white ring-1 ring-slate-100 shadow-sm overflow-hidden">
      <button type="button" class="flex items-center justify-between gap-4 px-5 py-4 text-left">
        <span class="font-medium text-slate-800">${f.q}</span>
        <span class="faq-icon text-teal-500 text-xl font-light shrink-0">+</span>
      </button>
      <div class="faq-body"><p class="px-5 pb-5 text-sm text-slate-600">${f.a}</p></div>
    </div>`).join('');

  document.querySelectorAll('.faq-item button').forEach((btn) => {
    btn.addEventListener('click', () => btn.parentElement.classList.toggle('open'));
  });
}

/* ---------- WhatsApp links ---------- */
function wireWhatsApp() {
  const generic = waLink('Hola Sonrisa Dental, quiero agendar una cita 🦷');
  document.getElementById('heroWa').href = generic;
  document.getElementById('waFab').href = generic;
}

function wireForm() {
  document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const msg =
      `Hola Sonrisa Dental 🦷, quiero agendar una cita:\n` +
      `• Nombre: ${f.nombre.value || '—'}\n` +
      `• Servicio: ${f.servicio.value || '—'}\n` +
      `• Fecha preferida: ${f.fecha.value || 'por coordinar'}\n` +
      `• WhatsApp: ${f.whatsapp.value || '—'}`;
    window.open(waLink(msg), '_blank', 'noopener');
  });
}

/* ---------- Nav behavior ---------- */
function wireNav() {
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const menu = document.getElementById('mobileMenu');
  document.getElementById('navToggle').addEventListener('click', () => menu.classList.toggle('hidden'));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => menu.classList.add('hidden')));
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderServices();
  renderTeam();
  renderReviews();
  renderFaqs();
  wireWhatsApp();
  wireForm();
  wireNav();
});
