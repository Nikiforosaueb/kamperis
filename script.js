/* =====================================================================
   VILLA KAMPERIS — SCRIPT.JS
   Language (EL/EN/FR) · Preloader · Cursor · Navbar · Hero Slideshow
   Parallax · Gallery Drag · Lightbox · Counters · Reveal · Booking Form
   Magnetic · Smooth Scroll
   ===================================================================== */
(function () {
  'use strict';

  /* ═══════════════════════ LANGUAGE ════════════════════════════════ */
  let lang = 'gr';

  function setLang(l) {
    lang = l;
    const htmlLang = { gr: 'el', en: 'en', fr: 'fr' }[l] || 'el';
    document.documentElement.lang = htmlLang;

    document.querySelectorAll('.gr-text').forEach(el => el.style.display = l === 'gr' ? '' : 'none');
    document.querySelectorAll('.en-text').forEach(el => el.style.display = l === 'en' ? '' : 'none');
    document.querySelectorAll('.fr-text').forEach(el => el.style.display = l === 'fr' ? '' : 'none');

    // data-gr / data-en / data-fr attribute elements
    document.querySelectorAll('[data-gr]').forEach(el => {
      const text = el.dataset[l] || el.dataset.gr;
      if (text) el.textContent = text;
    });

    // Active button
    ['gr', 'en', 'fr'].forEach(code => {
      const btn = document.getElementById('l-' + code);
      if (btn) btn.classList.toggle('active', code === l);
    });
  }

  ['l-gr', 'l-en', 'l-fr'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });

  setLang('gr');

  /* ═══════════════════════ PRELOADER ═══════════════════════════════ */
  const preloader = document.getElementById('preloader');
  const preTitle  = document.getElementById('pre-title');
  const preBar    = document.getElementById('pre-bar');
  let progress = 0;

  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => { preTitle.classList.add('show'); });

  function animateBar() {
    const iv = setInterval(() => {
      progress = Math.min(progress + Math.random() * 5 + 1.5, 100);
      preBar.style.width = progress + '%';
      if (progress >= 100) {
        clearInterval(iv);
        setTimeout(openCurtains, 320);
      }
    }, 28);
  }
  setTimeout(animateBar, 420);

  function openCurtains() {
    preloader.classList.add('open');
    setTimeout(() => {
      preloader.classList.add('hidden');
      document.body.style.overflow = '';
    }, 1100);
  }

  /* ═══════════════════════ CUSTOM CURSOR ═══════════════════════════ */
  const dot  = document.getElementById('c-dot');
  const ring = document.getElementById('c-ring');
  let ringX = window.innerWidth / 2, ringY = window.innerHeight / 2;
  let mouseX = ringX, mouseY = ringY;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  (function animateCursor() {
    ringX += (mouseX - ringX) * 0.11;
    ringY += (mouseY - ringY) * 0.11;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateCursor);
  })();

  const hoverTargets = 'a, button, .gal-item, .sg-main, .sg-side-item, .mosaic-item, .pill, .feat-list li, .form-submit, .lang-opt';
  document.querySelectorAll(hoverTargets).forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  /* ═══════════════════════ NAVBAR ══════════════════════════════════ */
  const navbar   = document.getElementById('navbar');
  const burger   = document.getElementById('burger');
  const navLinks = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  burger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    const spans = burger.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity  = '';
    }
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      burger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });

  /* ═══════════════════════ HERO SLIDESHOW ══════════════════════════ */
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hd');
  let current  = 0;
  let slideTimer;

  function goToSlide(idx) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function startSlideshow() { slideTimer = setInterval(() => goToSlide(current + 1), 5500); }
  function resetSlideshow()  { clearInterval(slideTimer); startSlideshow(); }

  dots.forEach(d => {
    d.addEventListener('click', () => { goToSlide(parseInt(d.dataset.slide)); resetSlideshow(); });
  });
  setTimeout(startSlideshow, 2000);

  /* ═══════════════════════ ISLAND PARALLAX ════════════════════════ */
  const islandPar = document.getElementById('islandPar');
  if (islandPar) {
    window.addEventListener('scroll', () => {
      const rect = islandPar.parentElement.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const r = -rect.top / window.innerHeight;
        islandPar.style.transform = `translateY(${r * 16}%)`;
      }
    }, { passive: true });
  }

  /* ═══════════════════════ SCROLL REVEAL (.reveal-up) ══════════════ */
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      // Stagger siblings in same parent
      const siblings = e.target.parentElement.querySelectorAll('.reveal-up:not(.visible)');
      siblings.forEach((s, i) => setTimeout(() => s.classList.add('visible'), i * 100));
      e.target.classList.add('visible');
      revealObs.unobserve(e.target);
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal-up').forEach(el => revealObs.observe(el));

  /* ═══════════════════════ IMAGE REVEAL (.img-reveal) ══════════════ */
  const imgRevealObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        imgRevealObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.img-reveal').forEach(el => imgRevealObs.observe(el));

  /* ═══════════════════════ ANIMATED COUNTERS ═══════════════════════ */
  const statEls = document.querySelectorAll('.stat-n');
  let countersStarted = false;

  function easeOutQuart(t) { return 1 - Math.pow(1 - t, 4); }

  function startCounters() {
    if (countersStarted) return;
    countersStarted = true;
    statEls.forEach(el => {
      const target = parseInt(el.dataset.target, 10);
      if (isNaN(target)) return;
      const duration = 1800;
      const start = performance.now();
      function update(now) {
        const t = Math.min((now - start) / duration, 1);
        el.textContent = Math.round(easeOutQuart(t) * target);
        if (t < 1) requestAnimationFrame(update);
        else el.textContent = target.toLocaleString();
      }
      requestAnimationFrame(update);
    });
  }

  const statsBar = document.getElementById('stats-bar');
  if (statsBar) {
    new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) startCounters();
    }, { threshold: 0.25 }).observe(statsBar);
  }

  /* ═══════════════════════ GALLERY DRAG ═══════════════════════════ */
  const galWrap  = document.getElementById('galWrap');
  const galTrack = document.getElementById('galTrack');

  if (galWrap && galTrack) {
    let isDragging = false, startX = 0, scrollLeft = 0;
    let velocity = 0, lastX = 0, lastT = 0, raf = null;

    galWrap.addEventListener('mousedown', e => {
      isDragging = true; galWrap.classList.add('is-dragging');
      startX = e.pageX - galWrap.offsetLeft;
      scrollLeft = galTrack._x || 0;
      lastX = e.pageX; lastT = Date.now();
      velocity = 0; cancelAnimationFrame(raf);
    });
    document.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false; galWrap.classList.remove('is-dragging');
      momentum();
    });
    document.addEventListener('mousemove', e => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - galWrap.offsetLeft;
      const now = Date.now();
      velocity = (e.pageX - lastX) / (now - lastT + 1) * 16;
      lastX = e.pageX; lastT = now;
      setTrackX(scrollLeft + (x - startX));
    });

    galWrap.addEventListener('touchstart', e => {
      startX = e.touches[0].pageX;
      scrollLeft = galTrack._x || 0;
      lastX = startX; lastT = Date.now();
      velocity = 0; cancelAnimationFrame(raf);
    }, { passive: true });
    galWrap.addEventListener('touchmove', e => {
      const x = e.touches[0].pageX;
      velocity = (x - lastX) / (Date.now() - lastT + 1) * 16;
      lastX = x; lastT = Date.now();
      setTrackX(scrollLeft + (x - startX));
    }, { passive: true });
    galWrap.addEventListener('touchend', momentum);

    function momentum() {
      velocity *= 0.92;
      setTrackX((galTrack._x || 0) + velocity);
      if (Math.abs(velocity) > 0.3) raf = requestAnimationFrame(momentum);
    }
    function maxX() { return -(galTrack.scrollWidth - galWrap.offsetWidth + 80); }
    function setTrackX(x) {
      const m = maxX();
      if (x > 0) x *= 0.15;
      else if (x < m) x = m + (x - m) * 0.15;
      galTrack._x = x;
      galTrack.style.transform = `translateX(${x}px)`;
    }
    setTrackX(0);
  }

  /* ═══════════════════════ LIGHTBOX ════════════════════════════════ */
  const lightbox = document.getElementById('lightbox');
  const lbImg    = document.getElementById('lb-img');
  const lbClose  = document.getElementById('lb-close');
  const lbPrev   = document.getElementById('lb-prev');
  const lbNext   = document.getElementById('lb-next');
  let lbIdx = 0, activeLbSet;

  const lbImages = [
    { src: 'images/hero.jpg',      alt: 'Εξωτερική Όψη'          },
    { src: 'images/about.jpg',     alt: 'Κήπος & Βίλα'           },
    { src: 'images/gallery3.jpg',  alt: 'Πισίνα'                  },
    { src: 'images/gallery4.jpg',  alt: 'Πισίνα το Δειλινό'      },
    { src: 'images/gallery2.jpg',  alt: 'Υπαίθρια Τραπεζαρία'   },
    { src: 'images/gallery1.jpg',  alt: 'Στεγασμένη Βεράντα'     },
    { src: 'images/gallery6.jpg',  alt: 'BBQ & Κήπος'            },
    { src: 'images/gallery5.jpg',  alt: 'Εσωτερικό'              },
    { src: 'images/gallery7.jpg',  alt: 'Μπάνιο'                 },
    { src: 'images/103.jpg',       alt: 'Πισίνα & Jacuzzi'       },
    { src: 'images/101.jpg',       alt: 'Βίλα μέσα από τον κήπο' },
    { src: 'images/116.jpg',       alt: 'Βραδινή Ατμόσφαιρα'    },
  ];
  const mosaicImages = [
    { src: 'images/110.jpg',      alt: 'Pool & Garden'   },
    { src: 'images/gallery1.jpg', alt: 'Covered Terrace' },
    { src: 'images/gallery6.jpg', alt: 'BBQ & Garden'    },
    { src: 'images/104.jpg',      alt: 'Pool View'       },
    { src: 'images/107.jpg',      alt: 'Night'           },
    { src: 'images/gallery7.jpg', alt: 'Bathroom'        },
    { src: 'images/111.jpg',      alt: 'Villa Evening'   },
    { src: 'images/115.jpg',      alt: 'Exterior'        },
  ];

  lbImg.style.transition = 'opacity .18s';

  function openLb(idx, imgSet) {
    activeLbSet = imgSet; lbIdx = idx;
    lbImg.src = activeLbSet[idx].src;
    lbImg.alt = activeLbSet[idx].alt;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeLb() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => { lbImg.src = ''; }, 400);
  }
  function lbGo(dir) {
    lbIdx = (lbIdx + dir + activeLbSet.length) % activeLbSet.length;
    lbImg.style.opacity = '0';
    setTimeout(() => {
      lbImg.src = activeLbSet[lbIdx].src;
      lbImg.alt = activeLbSet[lbIdx].alt;
      lbImg.style.opacity = '1';
    }, 180);
  }

  document.querySelectorAll('.gal-item').forEach((item, i) =>
    item.addEventListener('click', () => openLb(i, lbImages)));
  document.querySelectorAll('.mosaic-item').forEach((item, i) =>
    item.addEventListener('click', () => openLb(i, mosaicImages)));

  if (lbClose) lbClose.addEventListener('click', closeLb);
  if (lbPrev)  lbPrev.addEventListener('click',  () => lbGo(-1));
  if (lbNext)  lbNext.addEventListener('click',  () => lbGo(1));
  if (lightbox) lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLb(); });
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape')     closeLb();
    if (e.key === 'ArrowLeft')  lbGo(-1);
    if (e.key === 'ArrowRight') lbGo(1);
  });

  /* ═══════════════════════ BOOKING FORM ════════════════════════════ */
  const bookingForm = document.getElementById('bookingForm');
  const formSuccess = document.getElementById('formSuccess');

  if (bookingForm) {
    bookingForm.addEventListener('submit', e => {
      e.preventDefault();
      const name  = document.getElementById('f-name');
      const email = document.getElementById('f-email');

      let valid = true;
      [name, email].forEach(f => {
        if (!f.value.trim()) {
          f.style.borderColor = 'rgba(180,60,60,0.65)';
          valid = false;
        } else {
          f.style.borderColor = '';
        }
      });
      if (!valid) return;

      const checkin  = document.getElementById('f-checkin').value;
      const checkout = document.getElementById('f-checkout').value;
      const guests   = document.getElementById('f-guests').value;
      const phone    = document.getElementById('f-phone').value;
      const msg      = document.getElementById('f-msg').value;

      const body = [
        `Name: ${name.value}`,
        `Email: ${email.value}`,
        phone    ? `Phone: ${phone}`        : '',
        checkin  ? `Check-in: ${checkin}`   : '',
        checkout ? `Check-out: ${checkout}` : '',
        guests   ? `Guests: ${guests}`      : '',
        msg      ? `\nMessage:\n${msg}`     : '',
      ].filter(Boolean).join('\n');

      window.location.href =
        `mailto:villakamperis@gmail.com?subject=${encodeURIComponent('Villa Kamperis — Booking Request')}&body=${encodeURIComponent(body)}`;

      setTimeout(() => {
        bookingForm.style.display = 'none';
        if (formSuccess) formSuccess.style.display = 'block';
      }, 400);
    });
  }

  /* ═══════════════════════ MAGNETIC BUTTONS ════════════════════════ */
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width  / 2);
      const dy = e.clientY - (rect.top  + rect.height / 2);
      btn.style.transform = `translate(${dx * 0.2}px, ${dy * 0.2}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });

  /* ═══════════════════════ SMOOTH SCROLL ═══════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

})();
