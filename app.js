(function () {
  'use strict';

  /**
   * Central Site Configuration — edit once to update domain, Maps link, and photos.
   */
  var SITE_CONFIG = {
    // Keep in sync with <link rel="canonical"> and JSON-LD in index.html.
    siteUrl: 'https://shubbambira.github.io/jaisalmer-sightseeing-taxi/',

    // Exact Google Business Profile URL for Jaisalmer Sightseeing Taxi Service.
    googleMapsUrl:
      'https://www.google.com/maps/place/Jaisalmer+Sightseeing+Taxi+Service/@26.9136962,70.9209229,19z/data=!4m6!3m5!1s0x3947bd57b26ea375:0x6aea9a4cde7b1267!8m2!3d26.9136962!4d70.9209229!16s%2Fg%2F11p8331zr9',

    whatsappNumber: '919875235406',

    // Populate with real image paths (e.g., 'assets/innova-exterior.jpg') once photos are uploaded.
    // Leaving keys as null prevents 404 console errors and keeps #gallery hidden automatically.
    photos: {
      // Fleet vehicles
      innovaExterior: 'assets/innova-exterior.jpg',
      sedanExterior: 'assets/sedan-exterior.jpg',
      suvExterior: 'assets/suv-exterior.jpg',
      tempoExterior: 'assets/tempo-exterior.jpg',

      // Jaisalmer Sights & Route cards
      sightFort: 'assets/sight-fort.jpg',
      sightSamDunes: 'assets/sight-sam-dunes.jpg',
      sightLongewala: 'assets/sight-longewala.jpg',
      sightTransfers: 'assets/sight-transfers.jpg',
      sightJodhpur: 'assets/sight-jodhpur.jpg',
      sightRajasthan: 'assets/sight-rajasthan.jpg',

      // Gallery (hidden until at least one key is non-null)
      innovaInterior: null,
      innovaLuggage: null,
      gadisarOffice: null
    }
  };

  var PHOTO_META = {
    innovaExterior: {
      alt: 'Owner-operated Toyota Innova 7-seater dual-AC taxi with yellow plate in Jaisalmer',
      lazy: false
    },
    sedanExterior: {
      alt: 'Toyota Etios / Swift Dzire 4-seater full-AC sedan cab in Jaisalmer',
      lazy: true
    },
    suvExterior: {
      alt: 'Innova Crysta / Ertiga 6-7 seater highway MPV cab in Jaisalmer',
      lazy: true
    },
    tempoExterior: {
      alt: '12-17 seater pushback AC Tempo Traveller coach for Jaisalmer group tours',
      lazy: true
    },
    sightFort: {
      alt: 'Golden sandstone Jaisalmer Fort (Sonar Quila) and Gadisar Lake sightseeing route',
      lazy: true
    },
    sightSamDunes: {
      alt: 'Sam Sand Dunes sunset and Kuldhara heritage desert tour in Jaisalmer',
      lazy: true
    },
    sightLongewala: {
      alt: 'Longewala War Memorial and Tanot Mata Temple border highway tour',
      lazy: true
    },
    sightTransfers: {
      alt: '24x7 Jaisalmer Airport, Railway Station and Sam desert camp cab pickup',
      lazy: true
    },
    sightJodhpur: {
      alt: 'Direct Jaisalmer to Jodhpur highway cab drop and round trip',
      lazy: true
    },
    sightRajasthan: {
      alt: 'Multi-day Rajasthan outstation tours from Jaisalmer to Udaipur, Bikaner and Jaipur',
      lazy: true
    }
  };

  var FLEET_AUTH_LABELS = {
    innovaExterior: 'Actual Owner Cab',
    sedanExterior: 'Representative Model',
    suvExterior: 'Representative Model',
    tempoExterior: 'Representative Model'
  };

  var GALLERY_ITEMS = [
    {
      key: 'innovaInterior',
      caption: 'Dual-AC Cabin & Seats (Toyota Innova)',
      alt: 'Clean sanitized Toyota Innova 7-seater dual AC interior cabin and passenger seats'
    },
    {
      key: 'innovaLuggage',
      caption: '4\u20135 Bag Boot Space (Innova)',
      alt: 'Toyota Innova spacious luggage boot fitting 4 to 5 large trolley suitcases'
    },
    {
      key: 'gadisarOffice',
      caption: 'Mohangarh Road Office near Gadisar Choraha',
      alt: 'Jaisalmer Sightseeing Taxi Service office at 5 Gandhi Colony, Mohangarh Road near Gadisar Choraha'
    }
  ];

  /**
   * Applies SITE_CONFIG.googleMapsUrl across map anchor links.
   */
  function applySiteConfig() {
    document.querySelectorAll('[data-map-link]').forEach(function (link) {
      if (SITE_CONFIG.googleMapsUrl) {
        link.href = SITE_CONFIG.googleMapsUrl;
      }
    });
  }

  /**
   * Formats YYYY-MM-DD into a readable date string like "30 Dec 2026".
   */
  function formatReadableDate(isoDate) {
    if (!isoDate) return 'Flexible / To be confirmed';
    var parts = isoDate.split('-');
    if (parts.length !== 3) return isoDate;
    var year = Number(parts[0]);
    var monthIndex = Number(parts[1]) - 1;
    var day = Number(parts[2]);
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    if (monthIndex < 0 || monthIndex > 11 || Number.isNaN(day) || Number.isNaN(year)) {
      return isoDate;
    }
    return day + ' ' + months[monthIndex] + ' ' + year;
  }

  /**
   * Returns today's local date in YYYY-MM-DD format for date input min/default value.
   */
  function getTodayLocalISO() {
    var now = new Date();
    var yyyy = now.getFullYear();
    var mm = String(now.getMonth() + 1).padStart(2, '0');
    var dd = String(now.getDate()).padStart(2, '0');
    return yyyy + '-' + mm + '-' + dd;
  }

  /**
   * Returns true when user prefers reduced motion.
   */
  function prefersReducedMotion() {
    return Boolean(
      typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  /**
   * Smoothly scrolls back to top (y = 0) when clicking a[href="#top"].
   */
  function initBackToTop(closeNavFn) {
    document.querySelectorAll('a[href="#top"]').forEach(function (link) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        if (typeof closeNavFn === 'function') {
          closeNavFn();
        }
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth'
        });
      });
    });
  }

  /**
   * Initializes the Hero Direct Fare WhatsApp form.
   */
  function initQuoteForm() {
    var form = document.getElementById('whatsapp-quote-form');
    var routeEl = document.getElementById('route-select');
    var dateEl = document.getElementById('travel-date');
    var pickupEl = document.getElementById('pickup-location');
    var feedbackEl = document.getElementById('quote-feedback');

    if (!form || !routeEl || !dateEl || !pickupEl) return;

    var todayISO = getTodayLocalISO();
    dateEl.min = todayISO;
    dateEl.value = todayISO;

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var selectedRoute = routeEl.value || 'Jaisalmer Cab Inquiry';
      var selectedCarInput = form.querySelector('input[name="car"]:checked');
      var selectedCar = selectedCarInput ? selectedCarInput.value : 'Toyota Innova (7-Seater · Owner Flagship)';
      var formattedDate = formatReadableDate(dateEl.value);
      var pickup = pickupEl.value.trim() || 'Jaisalmer (Exact hotel/camp to be confirmed)';

      var message = [
        'Hello Jaisalmer Sightseeing Taxi Service,',
        'I would like a direct-owner fare quote:',
        '- Route: ' + selectedRoute,
        '- Car Choice: ' + selectedCar,
        '- Travel Date: ' + formattedDate,
        '- Pickup Location: ' + pickup,
        '',
        'Please share cab availability and transparent direct rates.'
      ].join('\n');

      var waUrl = 'https://wa.me/' + SITE_CONFIG.whatsappNumber + '?text=' + encodeURIComponent(message);

      if (feedbackEl) {
        feedbackEl.classList.add('is-success');
        feedbackEl.innerHTML = '';
        var statusText = document.createTextNode('Opening WhatsApp with your quote request... ');
        var fallbackLink = document.createElement('a');
        fallbackLink.href = waUrl;
        fallbackLink.target = '_blank';
        fallbackLink.rel = 'noopener noreferrer';
        fallbackLink.textContent = 'Tap here if it did not open';
        fallbackLink.style.textDecoration = 'underline';
        fallbackLink.style.fontWeight = '600';
        feedbackEl.appendChild(statusText);
        feedbackEl.appendChild(fallbackLink);
      }

      if (window.innerWidth < 768) {
        window.location.href = waUrl;
      } else {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      }
    });
  }

  /**
   * Handles mobile navigation drawer open/close state and returns closeNav callback.
   */
  function initMobileNav() {
    var toggle = document.getElementById('menu-toggle');
    var nav = document.getElementById('main-nav');
    if (!toggle || !nav) return function () { };

    function closeNav() {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeNav();
        toggle.focus();
      }
    });

    return closeNav;
  }

  /**
   * Initializes horizontal Apple-style sliding rails:
   * - Wires Prev/Next buttons by 1 card width + gap
   * - Updates button disabled state cleanly on scroll/resize
   * - Renders and syncs mobile progress dots
   */
  function initHorizontalRails() {
    document.querySelectorAll('[data-rail]').forEach(function (section) {
      var railId = section.getAttribute('data-rail');
      var track = railId ? document.getElementById(railId) : null;
      if (!track) return;

      var cards = Array.prototype.slice.call(track.querySelectorAll('.rail-card'));
      var prevBtn = section.querySelector('[data-rail-prev="' + railId + '"]');
      var nextBtn = section.querySelector('[data-rail-next="' + railId + '"]');
      var dotsWrap = section.querySelector('[data-rail-dots="' + railId + '"]');
      var dots = [];

      function getStepWidth() {
        if (!cards.length) return 340;
        var cardRect = cards[0].getBoundingClientRect ? cards[0].getBoundingClientRect() : null;
        var cardWidth = cardRect && cardRect.width > 0 ? cardRect.width : 340;
        var style = typeof window.getComputedStyle === 'function' ? window.getComputedStyle(track) : null;
        var gap = style ? parseFloat(style.columnGap || style.gap) || 20 : 20;
        return cardWidth + gap;
      }

      function setActiveDot(index) {
        dots.forEach(function (dot, i) {
          dot.classList.toggle('is-active', i === index);
        });
      }

      function updateNavState() {
        if (prevBtn) {
          prevBtn.disabled = track.scrollLeft <= 2;
        }
        if (nextBtn) {
          nextBtn.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
        }
        if (dots.length) {
          var step = getStepWidth();
          var idx = Math.max(0, Math.min(dots.length - 1, Math.round(track.scrollLeft / step)));
          setActiveDot(idx);
        }
      }

      if (dotsWrap && cards.length > 1) {
        dotsWrap.innerHTML = '';
        cards.forEach(function (_, idx) {
          var dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'rail-dot' + (idx === 0 ? ' is-active' : '');
          dot.setAttribute('aria-label', 'Slide ' + (idx + 1));
          dot.addEventListener('click', function () {
            track.scrollTo({
              left: idx * getStepWidth(),
              behavior: prefersReducedMotion() ? 'auto' : 'smooth'
            });
          });
          dotsWrap.appendChild(dot);
          dots.push(dot);
        });
      }

      if (typeof window.IntersectionObserver === 'function' && dots.length) {
        var observer = new window.IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
                var idx = cards.indexOf(entry.target);
                if (idx >= 0) setActiveDot(idx);
              }
            });
          },
          { root: track, threshold: 0.6 }
        );
        cards.forEach(function (card) {
          observer.observe(card);
        });
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          track.scrollBy({ left: -getStepWidth(), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          track.scrollBy({ left: getStepWidth(), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        });
      }

      track.addEventListener('scroll', updateNavState, { passive: true });
      window.addEventListener('resize', updateNavState, { passive: true });
      updateNavState();
    });
  }

  /**
   * Handles accessible FAQ accordion toggling.
   */
  function initFaqAccordion() {
    var triggers = document.querySelectorAll('.faq-trigger');
    if (!triggers.length) return;

    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var panelId = trigger.getAttribute('aria-controls');
        var panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;

        var isExpanded = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', String(!isExpanded));
        panel.hidden = isExpanded;
      });
    });
  }

  /**
   * Dynamically renders fleet, sight-stage, & gallery photos ONLY when configured in SITE_CONFIG.photos,
   * preventing 404 console errors when local photos are not uploaded yet.
   */
  function initSmartPhotosAndLightbox() {
    var photos = SITE_CONFIG.photos || {};

    // 1. Fleet & Sight cards photo injection
    document.querySelectorAll('[data-photo-slot]').forEach(function (container) {
      var key = container.getAttribute('data-photo-slot');
      var src = key ? photos[key] : null;
      var isSightStage = container.classList.contains('sight-stage');

      if (!src) {
        if (!isSightStage) {
          container.hidden = true;
        } else {
          container.classList.remove('has-photo');
        }
        return;
      }

      var meta = PHOTO_META[key] || { alt: 'Jaisalmer Sightseeing Taxi Service', lazy: true };
      var img = document.createElement('img');
      img.src = src;
      img.alt = meta.alt;
      img.decoding = 'async';
      if (meta.lazy) img.loading = 'lazy';

      img.addEventListener('error', function () {
        img.remove();
        if (!isSightStage) {
          container.innerHTML = '';
          container.hidden = true;
        } else {
          container.classList.remove('has-photo');
        }
      });

      if (isSightStage) {
        container.insertBefore(img, container.firstChild);
        container.classList.add('has-photo');
      } else {
        container.innerHTML = '';
        container.appendChild(img);
        if (FLEET_AUTH_LABELS[key]) {
          var authPill = document.createElement('span');
          authPill.className = 'fleet-photo-pill';
          authPill.textContent = FLEET_AUTH_LABELS[key];
          container.appendChild(authPill);
        }
        container.hidden = false;
      }
    });

    // 2. Gallery section + nav links + accessible lightbox
    var gallerySection = document.getElementById('gallery');
    var galleryGrid = document.getElementById('gallery-grid');
    var galleryNavItems = document.querySelectorAll('[data-nav-gallery]');
    var activeItems = GALLERY_ITEMS.filter(function (item) {
      return Boolean(photos[item.key]);
    });

    if (!gallerySection || !galleryGrid || activeItems.length === 0) {
      if (gallerySection) gallerySection.hidden = true;
      galleryNavItems.forEach(function (item) {
        item.hidden = true;
      });
      return;
    }

    gallerySection.hidden = false;
    galleryNavItems.forEach(function (item) {
      item.hidden = false;
    });

    var lightbox = document.getElementById('gallery-lightbox');
    var lightboxMedia = document.getElementById('lightbox-media');
    var lightboxCaption = document.getElementById('lightbox-caption');
    var lightboxClose = document.getElementById('lightbox-close');
    var lastFocused = null;
    var previousBodyOverflow = '';

    function closeLightbox() {
      if (!lightbox || !lightboxMedia) return;
      lightbox.hidden = true;
      lightboxMedia.innerHTML = '';
      document.body.style.overflow = previousBodyOverflow;
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    function openLightbox(src, alt, captionText) {
      if (!lightbox || !lightboxMedia || !lightboxCaption || !lightboxClose) return;
      lastFocused = document.activeElement;
      previousBodyOverflow = document.body.style.overflow;

      var preview = document.createElement('img');
      preview.src = src;
      preview.alt = alt;
      lightboxMedia.innerHTML = '';
      lightboxMedia.appendChild(preview);
      lightboxCaption.textContent = captionText;
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      lightboxClose.focus();
    }

    galleryGrid.innerHTML = '';
    activeItems.forEach(function (item) {
      var src = photos[item.key];
      var figure = document.createElement('figure');
      figure.className = 'gallery-card';
      figure.tabIndex = 0;
      figure.setAttribute('role', 'button');
      figure.setAttribute('aria-label', 'View photo: ' + item.caption);

      var mediaWrap = document.createElement('div');
      mediaWrap.className = 'gallery-card__media';

      var img = document.createElement('img');
      img.src = src;
      img.alt = item.alt;
      img.loading = 'lazy';
      img.decoding = 'async';

      var figcaption = document.createElement('figcaption');
      figcaption.className = 'gallery-card__caption';
      figcaption.textContent = item.caption;

      img.addEventListener('error', function () {
        figure.remove();
        if (galleryGrid.children.length === 0) {
          gallerySection.hidden = true;
          galleryNavItems.forEach(function (navEl) {
            navEl.hidden = true;
          });
        }
      });

      figure.addEventListener('click', function () {
        openLightbox(src, item.alt, item.caption);
      });
      figure.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openLightbox(src, item.alt, item.caption);
        }
      });

      mediaWrap.appendChild(img);
      figure.appendChild(mediaWrap);
      figure.appendChild(figcaption);
      galleryGrid.appendChild(figure);
    });

    if (lightbox && lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
      lightbox.addEventListener('click', function (event) {
        if (event.target === lightbox) closeLightbox();
      });
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && !lightbox.hidden) {
          closeLightbox();
        }
      });
    }
  }

  /**
   * Keeps footer copyright year current without overwriting fallback.
   */
  function updateCopyrightYear() {
    var yearEl = document.getElementById('current-year');
    if (yearEl) {
      var year = new Date().getFullYear();
      if (year >= 2026) {
        yearEl.textContent = String(year);
      }
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    applySiteConfig();
    var closeNav = initMobileNav();
    initBackToTop(closeNav);
    initQuoteForm();
    initHorizontalRails();
    initFaqAccordion();
    initSmartPhotosAndLightbox();
    updateCopyrightYear();
  });
})();
