// MUSSA GUIDE TANZANIA — Site Scripts
// Editable values (rotating homepage text, WhatsApp numbers…) come from the
// Django admin via window.SITE_CONFIG; the literals below are only fallbacks.
var SITE = window.SITE_CONFIG || {};

document.addEventListener('DOMContentLoaded', function () {

  /* AOS scroll animations */
  if (window.AOS) {
    AOS.init({ duration: 800, once: true, offset: 60 });
  }

  /* Navbar shrink on scroll */
  const navbar = document.getElementById('mainNav');
  function onScroll() {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 60);
    const toTop = document.getElementById('toTopBtn');
    if (toTop) toTop.classList.toggle('show', window.scrollY > 500);
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  /* Active nav link = current page, matched via body[data-page] */
  const groups = {
    about: 'about-group',
    guides: 'about-group',
    certifications: 'about-group',
    packages: 'packages-group'
  };
  const currentPage = document.body.getAttribute('data-page');
  if (currentPage) {
    document.querySelectorAll('[data-page-link]').forEach((link) => {
      const val = link.getAttribute('data-page-link');
      if (val === currentPage || val === groups[currentPage]) link.classList.add('active');
    });
  }

  /* ---------- Mobile sidebar ---------- */
  const sidebar = document.getElementById('mobileSidebar');
  const overlay = document.getElementById('sidebarOverlay');
  const openBtn = document.getElementById('sidebarOpenBtn');
  const closeBtn = document.getElementById('sidebarCloseBtn');

  function openSidebar() {
    if (!sidebar) return;
    sidebar.classList.add('open');
    overlay.classList.add('open');
    document.body.classList.add('sidebar-open');
  }
  function closeSidebar() {
    if (!sidebar) return;
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
    document.body.classList.remove('sidebar-open');
  }
  if (openBtn) openBtn.addEventListener('click', openSidebar);
  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
  if (overlay) overlay.addEventListener('click', closeSidebar);

  /* Sidebar submenu (Packages) accordion toggle */
  document.querySelectorAll('.sb-toggle').forEach((btn) => {
    btn.addEventListener('click', function () {
      const sub = document.getElementById(this.getAttribute('data-target'));
      const caret = this.querySelector('.sb-caret');
      if (sub) sub.classList.toggle('open');
      if (caret) caret.classList.toggle('open');
    });
  });

  /* Back to top button */
  const toTopBtn = document.getElementById('toTopBtn');
  if (toTopBtn) {
    toTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* Typed.js hero tagline */
  if (window.Typed && document.getElementById('typed-hero')) {
    new Typed('#typed-hero', {
      strings: (SITE.typedStrings && SITE.typedStrings.length) ? SITE.typedStrings : [
        'Climb Kilimanjaro via Machame or Lemosho',
        'Safari the Serengeti &amp; Ngorongoro Crater',
        'Trek Mount Meru &amp; Udzungwa',
        'Book directly &mdash; no middlemen'
      ],
      typeSpeed: 42,
      backSpeed: 18,
      backDelay: 1600,
      startDelay: 300,
      loop: true,
      smartBackspace: true
    });
  }

  /* CountUp.js stats, triggered once visible */
  const counters = document.querySelectorAll('[data-countup]');
  if (counters.length && window.countUp) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const end = parseFloat(el.getAttribute('data-countup'));
          const decimals = el.getAttribute('data-decimals') ? parseInt(el.getAttribute('data-decimals')) : 0;
          const suffix = el.getAttribute('data-suffix') || '';
          const cu = new window.countUp.CountUp(el, end, { duration: 2, decimalPlaces: decimals, suffix: suffix });
          if (!cu.error) cu.start();
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach((c) => observer.observe(c));
  }

  /* Swiper — testimonials */
  if (window.Swiper && document.querySelector('.testi-swiper')) {
    new Swiper('.testi-swiper', {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      autoplay: { delay: 5000, disableOnInteraction: false },
      pagination: { el: '.testi-swiper .swiper-pagination', clickable: true },
      breakpoints: {
        768: { slidesPerView: 2 },
        992: { slidesPerView: 3 }
      }
    });
  }

  /* Swiper — destinations */
  if (window.Swiper && document.querySelector('.dest-swiper')) {
    new Swiper('.dest-swiper', {
      slidesPerView: 1.15,
      spaceBetween: 18,
      loop: true,
      autoplay: { delay: 3800, disableOnInteraction: false },
      navigation: {
        nextEl: '.dest-swiper .swiper-next',
        prevEl: '.dest-swiper .swiper-prev'
      },
      breakpoints: {
        576: { slidesPerView: 2.2 },
        992: { slidesPerView: 3.2 },
        1200: { slidesPerView: 4.2 }
      }
    });
  }

  /* GLightbox — gallery */
  if (window.GLightbox) {
    GLightbox({ selector: '.glightbox' });
  }

  /* WhatsApp booking form: build a prefilled wa.me message and open it */
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    const PEMBA_TRIPS = SITE.pembaTrips || ['Misali Island Day Trip', 'Ngezi Forest Tour', 'Sandbank & Snorkeling Trip'];
    const MUSSA_WA = SITE.bookingWhatsApp || '255749235394';
    const MASUD_WA = SITE.pembaWhatsApp || '255749235394';

    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('bf-name').value.trim();
      const phone = document.getElementById('bf-phone').value.trim();
      const email = document.getElementById('bf-email').value.trim();
      const country = document.getElementById('bf-country').value.trim();
      const trip = document.getElementById('bf-trip').value;
      const dates = document.getElementById('bf-dates').value.trim();
      const people = document.getElementById('bf-people').value.trim();
      const budget = document.getElementById('bf-budget').value.trim();
      const message = document.getElementById('bf-message').value.trim();

      let text = 'Hello! I would like to request a booking.\n\n';
      text += 'BOOKING REQUEST\n';
      text += '----------------------\n';
      text += `Name: ${name}\n`;
      text += `Phone/WhatsApp: ${phone}\n`;
      if (email) text += `Email: ${email}\n`;
      if (country) text += `Nationality: ${country}\n`;
      text += `Trip: ${trip}\n`;
      if (dates) text += `Preferred Start Date: ${dates}\n`;
      text += `Number of People: ${people}\n`;
      if (budget) text += `Budget Range: ${budget}\n`;
      if (message) text += `Notes: ${message}\n`;
      text += '----------------------\n';
      text += 'Sent from the ' + (SITE.siteName || 'Mussa Guide Tanzania') + ' website.';

      const targetNumber = PEMBA_TRIPS.includes(trip) ? MASUD_WA : MUSSA_WA;
      const url = 'https://wa.me/' + targetNumber + '?text=' + encodeURIComponent(text);
      window.open(url, '_blank');
    });
  }

  /* Per-itinerary booking forms (packages.html) — one under every route/trip */
  document.querySelectorAll('.itin-booking-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const trip = form.dataset.trip || '';
      const waNumber = form.dataset.wa || SITE.whatsApp || '255749235394';
      const get = (n) => { const el = form.querySelector('[name="' + n + '"]'); return el ? el.value.trim() : ''; };

      const name = get('bf-name');
      const phone = get('bf-phone');
      const email = get('bf-email');
      const country = get('bf-country');
      const people = get('bf-people');
      const dates = get('bf-dates');
      const message = get('bf-message');

      let text = 'Hello! I would like to request a booking.\n\n';
      text += 'BOOKING REQUEST\n';
      text += '----------------------\n';
      text += `Trip: ${trip}\n`;
      text += `Name: ${name}\n`;
      text += `Phone/WhatsApp: ${phone}\n`;
      if (email) text += `Email: ${email}\n`;
      if (country) text += `Nationality: ${country}\n`;
      text += `Number of People: ${people}\n`;
      if (dates) text += `Preferred Start Date: ${dates}\n`;
      if (message) text += `Notes: ${message}\n`;
      text += '----------------------\n';
      text += 'Sent from the ' + (SITE.siteName || 'Mussa Guide Tanzania') + ' website.';

      const url = 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(text);
      window.open(url, '_blank');
    });
  });

  /* Image placeholder fallback: show icon tile if a photo file is missing */
  const failed = (img) => img.complete && img.naturalWidth === 0 && img.getAttribute('src');
  const showFallback = function () {
    this.style.display = 'none';
    const fb = this.parentElement.querySelector('.ph-fallback');
    if (fb) fb.style.display = 'flex';
  };
  document.querySelectorAll('.ph img').forEach((img) => {
    img.addEventListener('error', showFallback);
    if (failed(img)) showFallback.call(img);  // already failed before this script ran
  });

  /* Hero background photo: hide cleanly (keep gradient) if the file is missing */
  document.querySelectorAll('.hero-bg-img').forEach((img) => {
    img.addEventListener('error', function () { this.style.display = 'none'; });
    if (failed(img)) img.style.display = 'none';
  });

});

/* ---------- WhatsApp floating menu (choose a number) ---------- */
document.addEventListener('DOMContentLoaded', function () {
  const waBtn = document.getElementById('waFloatBtn');
  const waWrap = document.getElementById('waFloatWrap');
  if (waBtn && waWrap) {
    waBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      waWrap.classList.toggle('open');
    });
    document.addEventListener('click', function (e) {
      if (waWrap.classList.contains('open') && !waWrap.contains(e.target)) {
        waWrap.classList.remove('open');
      }
    });
  }
});

/* ---------- Language switcher (EN / ES) — cookie + reload method ----------
   This is the reliable way to drive Google Translate: we set the same
   cookie Google's own widget reads on load, then reload the page. This
   avoids depending on the internal dropdown markup Google sometimes
   changes, which is the usual reason the old "click the hidden select"
   trick stops working. Requires the site to be served over http/https
   (a real host, not opened as a local file) since it relies on cookies. */
(function () {
  function getHostname() {
    try { return window.location.hostname; } catch (e) { return ''; }
  }
  /* localhost / 127.0.0.1 / file:// are not real registrable domains —
     browsers reject a cookie with a "domain=.host" attribute for these,
     which silently breaks the language switch during local testing.
     Only add the domain attribute for a real public hostname. */
  function isLocalHost(host) {
    return !host || host === 'localhost' || host === '127.0.0.1' || host === '' ||
      window.location.protocol === 'file:' || /^(\d{1,3}\.){3}\d{1,3}$/.test(host);
  }
  function setLangCookie(lang) {
    const host = getHostname();
    document.cookie = 'googtrans=/en/' + lang + '; path=/;';
    if (host && !isLocalHost(host)) {
      document.cookie = 'googtrans=/en/' + lang + '; path=/; domain=.' + host + ';';
    }
  }
  function clearLangCookie() {
    const host = getHostname();
    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    if (host && !isLocalHost(host)) {
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.' + host + ';';
    }
  }
  window.changeSiteLanguage = function (lang) {
    if (localStorage.getItem('msaroLang') === lang) return;
    localStorage.setItem('msaroLang', lang);
    if (lang === 'en') {
      clearLangCookie();
    } else {
      setLangCookie(lang);
    }
    location.reload();
  };
  document.addEventListener('DOMContentLoaded', function () {
    const saved = localStorage.getItem('msaroLang') || 'en';
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === saved);
      btn.addEventListener('click', function () {
        window.changeSiteLanguage(btn.getAttribute('data-lang'));
      });
    });
  });
})();

/* ---------- 3D tilt + glare effect for cards (desktop pointer only) ---------- */
(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (reduceMotion || !finePointer) return;

  const selector = '.pkg-card, .guide-card, .cert-card, .testi-card, .dest-card';
  /* Keep in sync with --ease in css/style.css. Setting the full
     `transition` shorthand (instead of just transitionDuration) is
     required so box-shadow/border-color keep transitioning smoothly —
     but that means every override below must re-list ALL three
     properties, or the missing ones silently stop transitioning. */
  const EASE = 'cubic-bezier(0.4,0,0.2,1)';
  const TILT_IN = 'transform .1s linear, box-shadow .5s ' + EASE + ', border-color .4s ' + EASE;
  const TILT_OUT = 'transform .6s cubic-bezier(.22,.85,.3,1.15), box-shadow .5s ' + EASE + ', border-color .4s ' + EASE;

  function bindTilt(el) {
    function onEnter() {
      el.style.transition = TILT_IN;
      el.classList.add('tilting');
    }
    function onMove(e) {
      // Recomputed every move (cheap for a handful of cards) rather than
      // cached on enter, so a scroll mid-hover can't leave stale
      // coordinates driving the tilt math.
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotY = (x - 0.5) * 10;
      const rotX = (0.5 - y) * 7;
      el.style.transform = 'perspective(1000px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) translateY(-8px) scale(1.02)';
      el.style.setProperty('--glare-x', (x * 100) + '%');
      el.style.setProperty('--glare-y', (y * 100) + '%');
    }
    function onLeave() {
      el.classList.remove('tilting');
      el.style.transition = TILT_OUT;
      el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)';
    }

    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll(selector).forEach(bindTilt);
  });
})();

/* ---------- Mobile sidebar — staggered menu entrance ---------- */
document.addEventListener('DOMContentLoaded', function () {
  const navItems = document.querySelectorAll('.mobile-sidebar .nav-flex > *');
  navItems.forEach(function (item, i) {
    item.style.transitionDelay = (i * 0.045) + 's';
  });
});


/* ---------- Customer details form before WhatsApp ----------
   Every wa.me link on the site (buttons, nav, footer, floating menu) first opens
   a two-step details form; WhatsApp opens only after it is filled in. */
document.addEventListener('DOMContentLoaded', function () {
  const modalEl = document.getElementById('waLeadModal');
  const form = document.getElementById('waLeadForm');
  if (!modalEl || !form || !window.bootstrap) return;

  const SITE = window.SITE_CONFIG || {};
  const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
  const tripSelect = document.getElementById('wl-trip');
  const peopleInput = document.getElementById('wl-people');
  const panels = form.querySelectorAll('.wl-step');
  const btnBack = form.querySelector('.wl-back');
  const btnNext = form.querySelector('.wl-next');
  const btnSend = form.querySelector('.wl-send');
  const stepLabel = form.querySelector('.wl-step-label');
  const bar = form.querySelector('.wl-bar > i');
  const TOTAL = 2;
  const val = (id) => document.getElementById(id).value.trim();
  let step = 1;
  let target = { number: SITE.bookingWhatsApp || SITE.whatsApp || '', intro: '' };

  (SITE.trips || []).forEach(function (label) {
    const opt = document.createElement('option');
    opt.textContent = label;
    tripSelect.appendChild(opt);
  });

  function setError(id, message) {
    const input = document.getElementById(id);
    const box = form.querySelector('[data-err-for="' + id + '"]');
    input.classList.toggle('is-invalid', !!message);
    if (box) { box.textContent = message || ''; box.classList.toggle('show', !!message); }
  }
  function clearErrors() { ['wl-name', 'wl-phone', 'wl-email', 'wl-people'].forEach(function (id) { setError(id, ''); }); }
  form.addEventListener('input', function (e) { if (e.target.id) setError(e.target.id, ''); });

  function goTo(n, focus) {
    step = n;
    panels.forEach(function (p) { p.classList.toggle('is-active', Number(p.dataset.step) === n); });
    btnBack.hidden = n === 1;
    btnNext.hidden = n === TOTAL;
    btnSend.hidden = n !== TOTAL;
    stepLabel.textContent = 'Step ' + n + ' of ' + TOTAL;
    bar.style.width = (n / TOTAL * 100) + '%';
    if (focus !== false) {
      const f = form.querySelector('.wl-step.is-active .form-control');
      if (f) setTimeout(function () { f.focus({ preventScroll: true }); }, 140);
    }
  }

  function validateStep1() {
    clearErrors();
    let firstBad = null;
    const fail = function (id, msg) { setError(id, msg); if (!firstBad) firstBad = id; };
    if (val('wl-name').length < 2) fail('wl-name', 'Please enter your full name.');
    const phone = val('wl-phone');
    if (!phone) fail('wl-phone', 'Please enter your phone number.');
    else if (phone.replace(/\D/g, '').length < 7 || !/^[+\d\s().-]+$/.test(phone)) fail('wl-phone', 'Enter a valid number, e.g. +255 7XX XXX XXX.');
    const email = val('wl-email');
    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) fail('wl-email', 'Please enter a valid email address.');
    if (firstBad) document.getElementById(firstBad).focus();
    return !firstBad;
  }
  function validateStep2() {
    setError('wl-people', '');
    const people = val('wl-people');
    if (people && (!/^\d+$/.test(people) || parseInt(people, 10) < 1)) {
      setError('wl-people', 'Enter 1 or more people.');
      peopleInput.focus();
      return false;
    }
    return true;
  }

  btnNext.addEventListener('click', function () { if (validateStep1()) goTo(2); });
  btnBack.addEventListener('click', function () { goTo(1); });
  form.querySelector('.wl-plus').addEventListener('click', function () {
    peopleInput.value = (parseInt(peopleInput.value, 10) || 0) + 1; setError('wl-people', '');
  });
  form.querySelector('.wl-minus').addEventListener('click', function () {
    const v = parseInt(peopleInput.value, 10) || 0;
    if (v > 0) peopleInput.value = Math.max(1, v - 1);
    setError('wl-people', '');
  });

  document.addEventListener('click', function (e) {
    const link = e.target.closest && e.target.closest('a[href*="wa.me/"]');
    if (!link || link.closest('#waLeadModal')) return;
    let url;
    try { url = new URL(link.href); } catch (err) { return; }
    e.preventDefault();
    target = {
      number: url.pathname.replace(/\D/g, ''),
      intro: url.searchParams.get('text') || ''
    };
    clearErrors();
    goTo(1, false);
    modal.show();
  }, true);

  modalEl.addEventListener('shown.bs.modal', function () {
    const first = document.getElementById('wl-name');
    if (step === 1 && first && !first.value) first.focus({ preventScroll: true });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (step === 1) { if (validateStep1()) goTo(2); return; }   // Enter key on step 1 = continue
    if (!validateStep1()) { goTo(1); return; }
    if (!validateStep2()) return;

    const name = val('wl-name');
    const phone = val('wl-phone');
    const email = val('wl-email');
    const country = val('wl-country');
    const trip = tripSelect.value;
    const dates = val('wl-dates');
    const people = val('wl-people');
    const message = val('wl-message');

    let text = (target.intro || 'Hello! I would like to know more about your tours.') + '\n\n';
    text += 'MY DETAILS\n----------------------\n';
    text += 'Name: ' + name + '\n';
    text += 'Phone/WhatsApp: ' + phone + '\n';
    if (email) text += 'Email: ' + email + '\n';
    if (country) text += 'Nationality: ' + country + '\n';
    if (trip) text += 'Trip: ' + trip + '\n';
    if (dates) text += 'Preferred Start Date: ' + dates + '\n';
    if (people) text += 'Number of People: ' + people + '\n';
    if (message) text += 'Notes: ' + message + '\n';
    text += '----------------------\n';
    text += 'Sent from the ' + (SITE.siteName || 'Mussa Guide Tanzania') + ' website.';

    // Pemba trips go to the Pemba number, unless the visitor picked a specific number.
    let number = target.number;
    const pemba = SITE.pembaTrips || [];
    if (trip && pemba.indexOf(trip) !== -1 && number === SITE.whatsApp) {
      number = SITE.pembaWhatsApp || number;
    }

    window.open('https://wa.me/' + number + '?text=' + encodeURIComponent(text), '_blank');
    modal.hide();
    form.reset();
    clearErrors();
    goTo(1, false);
  });
});
