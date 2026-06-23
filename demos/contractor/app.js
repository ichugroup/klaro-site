// Summit Roofing & Exteriors — demo by Klaro (getklaro.com)
(function () {
  'use strict';

  // Placeholder lead destination + click-to-call number
  var LEAD_EMAIL = 'leads@summitroofing.example';
  var CALL_NUMBER = '+15551234567';

  // Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Quote form -> builds a mailto with the lead, keeps click-to-call handy
  var form = document.getElementById('quoteForm');
  var note = document.getElementById('formNote');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = (form.name.value || '').trim();
      var phone = (form.phone.value || '').trim();
      var service = form.service.value || '';
      var zip = (form.zip.value || '').trim();

      if (!name || !phone || !zip) {
        form.reportValidity && form.reportValidity();
        return;
      }

      var subject = 'Free Inspection Request — ' + service + ' (' + zip + ')';
      var body =
        'New free-inspection lead from the website:\n\n' +
        'Name: ' + name + '\n' +
        'Phone: ' + phone + '\n' +
        'Service needed: ' + service + '\n' +
        'ZIP: ' + zip + '\n\n' +
        'Please call to schedule a same-week inspection.';

      var mailto =
        'mailto:' + LEAD_EMAIL +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      if (note) {
        note.classList.remove('hidden');
        note.textContent = 'Opening your email to send the request… or call ' +
          formatNumber(CALL_NUMBER) + '.';
      }

      window.location.href = mailto;
    });
  }

  function formatNumber(n) {
    var d = n.replace(/[^0-9]/g, '').slice(-10);
    if (d.length !== 10) return n;
    return '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6);
  }

  // Close other FAQ items when one opens (accordion behavior)
  var faqItems = document.querySelectorAll('#faqList details');
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item) other.open = false;
        });
      }
    });
  });

  // Smooth-close mobile nav anchors (native smooth-scroll handles the rest)
})();
