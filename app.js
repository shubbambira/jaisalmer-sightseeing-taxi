(function () {
  'use strict';

  /**
   * Central Site Configuration — edit once to update fares, domain, and Maps links.
   */
  var SITE_CONFIG = {
    // Replace with your live HTTPS domain and keep canonical / og:url / JSON-LD in index.html in sync.
    siteUrl: 'https://shubbambira.github.io/jaisalmer-sightseeing-taxi/',

    // Replace with your exact Google Business Profile share link when available.
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jaisalmer+Sightseeing+Taxi+Service,+Mohangarh+Road,+Jaisalmer',

    whatsappNumber: '919875235406',

    // Enter numeric INR rates (e.g., etios: 1800, innova: 2600) to show exact pricing badges.
    // Leaving either value as null displays: "Direct Owner Rate — Tap for Instant WhatsApp Quote".
    fares: {
      localSightseeing: { etios: null, innova: null, unit: 'trip' },
      samSandDunes: { etios: null, innova: null, unit: 'trip' },
      longewalaTanot: { etios: null, innova: null, unit: 'trip' },
      airportStation: { etios: null, innova: null, unit: 'trip' },
      jodhpurTransfer: { etios: null, innova: null, unit: 'trip' },
      outstationRajasthan: { etios: null, innova: null, unit: 'km' }
    }
  };

  /**
   * Formats numeric INR amounts cleanly (e.g., 1800 -> "1,800").
   */
  function formatINR(amount) {
    return Number(amount).toLocaleString('en-IN');
  }

  /**
   * Applies SITE_CONFIG.googleMapsUrl and SITE_CONFIG.fares across the DOM.
   */
  function applySiteConfig() {
    document.querySelectorAll('[data-map-link]').forEach(function (link) {
      if (SITE_CONFIG.googleMapsUrl) {
        link.href = SITE_CONFIG.googleMapsUrl;
      }
    });

    document.querySelectorAll('[data-fare-route]').forEach(function (badge) {
      var routeKey = badge.getAttribute('data-fare-route');
      var fare = routeKey ? SITE_CONFIG.fares[routeKey] : null;

      if (!fare || fare.etios === null || fare.innova === null) {
        badge.textContent = 'Direct Owner Rate \u2014 Confirm on WhatsApp Below';
        return;
      }

      if (fare.unit === 'km') {
        badge.textContent =
          'Etios \u20B9' + formatINR(fare.etios) + '/km | Innova \u20B9' + formatINR(fare.innova) + '/km + driver allowance';
      } else {
        badge.textContent =
          'Etios from \u20B9' + formatINR(fare.etios) + ' | Innova from \u20B9' + formatINR(fare.innova);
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
   * Returns today's local date in YYYY-MM-DD format for date input min attribute.
   */
  function getTodayLocalISO() {
    var now = new Date();
    var yyyy = now.getFullYear();
    var mm = String(now.getMonth() + 1).padStart(2, '0');
    var dd = String(now.getDate()).padStart(2, '0');
    return yyyy + '-' + mm + '-' + dd;
  }

  /**
   * Initializes the Hero Instant Direct Fare WhatsApp form.
   */
  function initQuoteForm() {
    var form = document.getElementById('whatsapp-quote-form');
    var routeEl = document.getElementById('route-select');
    var dateEl = document.getElementById('travel-date');
    var pickupEl = document.getElementById('pickup-location');
    var feedbackEl = document.getElementById('quote-feedback');

    if (!form || !routeEl || !dateEl || !pickupEl) return;

    dateEl.min = getTodayLocalISO();

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var selectedRoute = routeEl.value || 'Jaisalmer Cab Inquiry';
      var selectedCarInput = form.querySelector('input[name="car"]:checked');
      var selectedCar = selectedCarInput ? selectedCarInput.value : 'Toyota Innova 7-Seater';
      var formattedDate = formatReadableDate(dateEl.value);
      var pickup = pickupEl.value.trim() || 'Jaisalmer (Exact hotel/camp to be confirmed)';

      var message = [
        'Hello Jaisalmer Sightseeing Taxi Service,',
        'I would like a direct-owner fare quote:',
        '• Route: ' + selectedRoute,
        '• Car Choice: ' + selectedCar,
        '• Travel Date: ' + formattedDate,
        '• Pickup Location: ' + pickup,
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
        fallbackLink.style.fontWeight = '700';
        feedbackEl.appendChild(statusText);
        feedbackEl.appendChild(fallbackLink);
      }

      var popup = window.open(waUrl, '_blank', 'noopener,noreferrer');
      if (!popup) {
        window.location.href = waUrl;
      }
    });
  }

  /**
   * Handles mobile navigation drawer open/close state.
   */
  function initMobileNav() {
    var toggle = document.getElementById('menu-toggle');
    var nav = document.getElementById('main-nav');
    if (!toggle || !nav) return;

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
   * Gracefully falls back to SVG placeholders if local photo assets are not added yet,
   * and enables click-to-zoom lightbox with body scroll locking when real photos are loaded.
   */
  function initMediaSlotsAndLightbox() {
    var lightbox = document.getElementById('gallery-lightbox');
    var lightboxMedia = document.getElementById('lightbox-media');
    var lightboxCaption = document.getElementById('lightbox-caption');
    var lightboxClose = document.getElementById('lightbox-close');
    var lastFocused = null;
    var previousBodyOverflow = '';

    function markMissing(img) {
      img.classList.remove('is-loaded');
      img.classList.add('is-missing');
      var card = img.closest('.gallery-card');
      if (card) card.classList.remove('is-zoomable');
    }

    function markLoaded(img) {
      img.classList.remove('is-missing');
      img.classList.add('is-loaded');
      var card = img.closest('.gallery-card');
      if (card) card.classList.add('is-zoomable');
    }

    document.querySelectorAll('.media-img').forEach(function (img) {
      if (img.complete) {
        if (img.naturalWidth === 0) {
          markMissing(img);
        } else {
          markLoaded(img);
        }
      }

      img.addEventListener('load', function () {
        if (img.naturalWidth > 0) {
          markLoaded(img);
        } else {
          markMissing(img);
        }
      });

      img.addEventListener('error', function () {
        markMissing(img);
      });
    });

    if (!lightbox || !lightboxMedia || !lightboxCaption || !lightboxClose) return;

    function closeLightbox() {
      lightbox.hidden = true;
      lightboxMedia.innerHTML = '';
      document.body.style.overflow = previousBodyOverflow;
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    document.querySelectorAll('.gallery-card').forEach(function (card) {
      card.addEventListener('click', function () {
        if (!card.classList.contains('is-zoomable')) return;
        var img = card.querySelector('.media-img');
        var caption = card.querySelector('.gallery-card__caption');
        if (!img || img.classList.contains('is-missing')) return;

        lastFocused = document.activeElement;
        previousBodyOverflow = document.body.style.overflow;
        var preview = document.createElement('img');
        preview.src = img.currentSrc || img.src;
        preview.alt = img.alt;
        lightboxMedia.innerHTML = '';
        lightboxMedia.appendChild(preview);
        lightboxCaption.textContent = caption ? caption.textContent : img.alt;
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
        lightboxClose.focus();
      });
    });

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
    initQuoteForm();
    initMobileNav();
    initFaqAccordion();
    initMediaSlotsAndLightbox();
    updateCopyrightYear();
  });
})();
