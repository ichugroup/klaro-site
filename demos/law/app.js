// Hartwell Legal — demo interactions

(function () {
  'use strict';

  var INTAKE_EMAIL = 'intake@hartwell-legal.example';
  var PHONE = '+18005550199';

  // Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Sticky nav background on scroll
  var nav = document.getElementById('nav');
  function onScroll() {
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Consultation form -> mailto
  var form = document.getElementById('consult-form');
  var toast = document.getElementById('toast');

  function showToast() {
    if (!toast) return;
    toast.classList.add('show');
    setTimeout(function () { toast.classList.remove('show'); }, 4000);
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (form.name.value || '').trim();
      var phone = (form.phone.value || '').trim();
      var caseType = form.casetype.value || '';
      var message = (form.message.value || '').trim();

      var subject = 'Free Case Evaluation Request — ' + (name || 'New Lead');
      var bodyLines = [
        'New consultation request from the Hartwell Legal website:',
        '',
        'Name: ' + name,
        'Phone: ' + phone,
        'Case Type: ' + caseType,
        '',
        'Details:',
        message || '(none provided)',
        '',
        '— Sent from hartwell-legal demo site'
      ];
      var href = 'mailto:' + INTAKE_EMAIL +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(bodyLines.join('\n'));

      window.location.href = href;
      showToast();
    });
  }

  // Scroll reveal
  var revealTargets = document.querySelectorAll(
    '.practice-card, .why-stat, .result-amount, .testimonial, .process-step, .faq-item'
  );
  revealTargets.forEach(function (el) { el.classList.add('reveal'); });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('in'); });
  }

  // Smooth-scroll for in-page anchors (closes any nuance with sticky header)
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var y = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });
})();
