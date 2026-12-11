/**
 * بامـ‌لند — JS سبک + تم + مودال آیتم
 */
(function () {
  /* Page loader — elegant orbit */
  (function () {
    var minMs = 700;
    var start = Date.now();
    function hideLoader() {
      var el = document.getElementById('page-loader');
      if (!el) return;
      var wait = Math.max(0, minMs - (Date.now() - start));
      setTimeout(function () {
        el.classList.add('is-done');
        el.setAttribute('aria-busy', 'false');
        setTimeout(function () {
          if (el && el.parentNode) el.parentNode.removeChild(el);
        }, 550);
      }, wait);
    }
    if (document.readyState === 'complete') hideLoader();
    else window.addEventListener('load', hideLoader);
    // safety
    setTimeout(hideLoader, 4000);
  })();


  'use strict';

  window.BAMLAND = {
    siteName: 'کافه و رستوران بامـ‌لند',
    siteNameEn: 'Bamland Cafe & Restaurant',
    siteUrl: 'https://arakbamland.ir',
    instagram: 'arakbamlandcafe',
    instagramUrl: 'https://instagram.com/arakbamlandcafe',
    phone1: '09128586583',
    phone2: '09128586583',
    address: 'استان مرکزی، اراک، منطقه نمونه گردشگری نظم‌آباد، خیابان پدافند، مجموعه بامـ‌لند',
    addressShort: 'اراک، نظم‌آباد، مجموعه بامـ‌لند',
    city: 'اراک',
    province: 'مرکزی',
    geoLat: '34.0850',
    geoLng: '49.7000',
    openingHours: 'همه‌روزه از ۱۰ صبح تا ۱۲ شب'
  };

  window.formatPrice = function (price) {
    if (!price || price <= 0) return '—';
    try {
      return Number(price).toLocaleString('fa-IR') + ' تومان';
    } catch (e) {
      return Number(price).toLocaleString() + ' تومان';
    }
  };

  window.hasActiveDiscount = function (item) {
    if (!item || !item.discount_percent || item.discount_percent <= 0) return false;
    if (!item.discount_until) return true;
    return new Date(item.discount_until) > new Date();
  };

  window.finalPrice = function (item) {
    if (!hasActiveDiscount(item)) return Number(item.price) || 0;
    var p = Number(item.price) || 0;
    var d = Number(item.discount_percent) || 0;
    return Math.round((p * (100 - d)) / 100);
  };

  /* Custom refined icons */
  window.ICONS = {
    home: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 11.5L12 4l8 7.5"/><path d="M6.5 10.5V19a1 1 0 001 1h3.5v-5h2v5H16.5a1 1 0 001-1v-8.5"/></svg>',
    cafe: '<svg class="icon" viewBox="0 0 24 24"><path d="M5 9h11v6.5A3.5 3.5 0 0112.5 19h-4A3.5 3.5 0 015 15.5V9z"/><path d="M16 10h1.8a2.7 2.7 0 010 5.4H16"/><path d="M8 6.5c0-1 .7-1.5 1.5-1.5S11 5.5 11 6.5"/><path d="M12 6.5c0-1 .7-1.5 1.5-1.5S15 5.5 15 6.5"/></svg>',
    coffee: '<svg class="icon" viewBox="0 0 24 24"><path d="M5 9h11v6.5A3.5 3.5 0 0112.5 19h-4A3.5 3.5 0 015 15.5V9z"/><path d="M16 10.2h1.9a2.6 2.6 0 010 5.2H16"/><path d="M8.2 6.2c.2-1.2 1-2 1.8-2"/><path d="M11.5 6.2c.2-1.2 1-2 1.8-2"/><path d="M6.5 21h8"/></svg>',
    burger: '<svg class="icon" viewBox="0 0 24 24"><path d="M4.5 10.5h15a2.2 2.2 0 00-2.1-3.5H6.6a2.2 2.2 0 00-2.1 3.5z"/><path d="M4.5 13.2h15"/><path d="M5.2 16.8h13.6a1.4 1.4 0 000-2.8H5.2a1.4 1.4 0 000 2.8z"/><circle cx="9" cy="9.2" r="0.7" fill="currentColor" stroke="none"/><circle cx="13.5" cy="9.5" r="0.55" fill="currentColor" stroke="none"/></svg>',
    pizza: '<svg class="icon" viewBox="0 0 24 24"><path d="M12 3.2c5.2 0 9.3 3.5 9.8 8.1-1.6-1-3.8-1.7-6.3-1.7-4.4 0-8.1 2-9.8 4.9C6.2 7.8 8.8 3.2 12 3.2z"/><path d="M5.7 14.6C7.4 12.2 10 10.6 13 10.6c2.2 0 4.2.7 5.8 1.8"/><path d="M4.8 17.2c1.9-2.2 4.7-3.6 7.9-3.6 1.6 0 3.1.3 4.4.9"/><circle cx="10.2" cy="8.2" r="0.9" fill="currentColor" stroke="none"/><circle cx="14.2" cy="7.4" r="0.7" fill="currentColor" stroke="none"/><circle cx="12.5" cy="12.8" r="0.75" fill="currentColor" stroke="none"/></svg>',
    pasta: '<svg class="icon" viewBox="0 0 24 24"><path d="M4.5 11c2.2-2.2 4.6-3.2 7.5-3.2S16.8 8.8 19 11"/><path d="M4.5 14.2c2.2-2 4.6-3 7.5-3s5.3 1 7.5 3"/><path d="M4.5 17.4c2.2-1.8 4.6-2.7 7.5-2.7s5.3.9 7.5 2.7"/><path d="M8 7.2c1.2-.9 2.6-1.4 4-1.4s2.8.5 4 1.4"/><path d="M12 4.5v1.2"/></svg>',
    salad: '<svg class="icon" viewBox="0 0 24 24"><path d="M4.5 13.5c0 3.6 3.3 6.3 7.5 6.3s7.5-2.7 7.5-6.3H4.5z"/><path d="M12 6.2c-1.8 0-2.8 1.6-2.8 2.6 1.6.1 2.6-.7 2.8-2.6z"/><path d="M9.2 7.4c-1.7.7-2.6 2.2-2 3.2 1-.7 2.3-1.5 2-3.2z"/><path d="M14.8 7.4c1.7.7 2.6 2.2 2 3.2-1-.7-2.3-1.5-2-3.2z"/><path d="M8.5 11.2c1.2-1 2.6-1.5 3.5-1.5"/></svg>',
    dessert: '<svg class="icon" viewBox="0 0 24 24"><path d="M6.2 11.2h11.6l-.9 7.2a1.6 1.6 0 01-1.6 1.4H8.7a1.6 1.6 0 01-1.6-1.4l-.9-7.2z"/><path d="M5.5 11.2c0-3.1 2.8-5.2 6.5-5.2s6.5 2.1 6.5 5.2"/><path d="M12 4.5v1.4"/><path d="M9.5 14.2h5"/><path d="M9.2 16.6h5.6"/></svg>',
    plate: '<svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="4.2"/><path d="M12 3.5v1.2"/></svg>',
    tag: '<svg class="icon" viewBox="0 0 24 24"><path d="M19.8 12.2l-7.6 7.6-8.8-8.8V4.5h6.6l9.8 7.7z"/><circle cx="8.2" cy="8.2" r="1.3" fill="currentColor" stroke="none"/></svg>',
    phone: '<svg class="icon" viewBox="0 0 24 24"><path d="M8.2 3.8h3.2l1.6 4.2-2 1.3a11 11 0 004.6 4.6l1.3-2 4.2 1.6v3.2a1.7 1.7 0 01-1.7 1.7A14.5 14.5 0 013.8 5.5a1.7 1.7 0 011.7-1.7z"/></svg>',
    map: '<svg class="icon" viewBox="0 0 24 24"><path d="M12 20.5s6.5-5.1 6.5-10.2a6.5 6.5 0 10-13 0c0 5.1 6.5 10.2 6.5 10.2z"/><circle cx="12" cy="10.2" r="2.3"/></svg>',
    instagram: '<svg class="icon" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.8"/><circle cx="17.2" cy="6.9" r="1.05" fill="currentColor" stroke="none"/></svg>',
    chevron: '<svg class="icon" viewBox="0 0 24 24"><path d="M14.5 6.5l-5 5.5 5 5.5"/></svg>',
    chevronLeft: '<svg class="icon" viewBox="0 0 24 24"><path d="M9.5 6.5l5 5.5-5 5.5"/></svg>',
    flame: '<svg class="icon icon-flame" viewBox="0 0 24 24"><defs><linearGradient id="fg" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#ff6b00"/><stop offset="55%" stop-color="#ff3d00"/><stop offset="100%" stop-color="#ffd54a"/></linearGradient><linearGradient id="fg2" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#ff9800"/><stop offset="100%" stop-color="#ffe082"/></linearGradient></defs><path fill="url(#fg)" stroke="none" d="M12.1 2.4c.4 2.2-.3 3.7-1.6 5.1 2.8.4 5.7 2.2 5.7 6.2 0 3.5-2.7 6.3-6.2 6.3S4 17.2 4 13.7c0-2.6 1.3-4.2 2.7-5.6-.6 1.5.1 2.7 1 3.5C8.2 9.2 10 6.2 12.1 2.4z"/><path fill="url(#fg2)" stroke="none" opacity="0.95" d="M12 9.2c.9 1.3.7 2.3 0 3.3 1.5.3 3 1.4 3 3.3 0 1.9-1.5 3.3-3.3 3.3S8.4 17.7 8.4 15.8c0-1.5.8-2.4 1.6-3.2-.2.9.3 1.5.8 1.9.3-1.4 1-2.9 1.2-5.3z"/></svg>',
    star: '<svg class="icon" viewBox="0 0 24 24"><path d="M12 3.5l2.3 5.7 6.2.6-4.7 4.1 1.4 6.1L12 17.2 6.8 20l1.4-6.1L3.5 9.8l6.2-.6L12 3.5z"/></svg>',
    arrowDown: '<svg class="icon" viewBox="0 0 24 24"><path d="M12 5v13"/><path d="M6.5 13.5L12 19l5.5-5.5"/></svg>',
    help: '<svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.3a2.4 2.4 0 114 2.1c-.7.4-1.4.9-1.4 2v.6"/><circle cx="12" cy="16.6" r="0.85" fill="currentColor" stroke="none"/></svg>',
    image: '<svg class="icon" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="14" rx="2.2"/><circle cx="8.6" cy="10.2" r="1.5"/><path d="M20 15.2l-4.6-4.4-3.6 3.5-1.8-1.7-5 5"/></svg>',
    tea: '<svg class="icon" viewBox="0 0 24 24"><path d="M6 9h10v6.2A3.2 3.2 0 0112.8 18.4H9.2A3.2 3.2 0 016 15.2V9z"/><path d="M16 10.5h1.6a2.2 2.2 0 010 4.4H16"/><path d="M9 6.2c.3-1.1 1-1.8 1.7-1.8"/><path d="M12 6.2c.3-1.1 1-1.8 1.7-1.8"/><path d="M7 20h8"/><path d="M10.5 4.5c0 1.2.5 1.8.5 2.5"/></svg>',
    milkshake: '<svg class="icon" viewBox="0 0 24 24"><path d="M8.2 10.2h7.6l-1 9.1a1.3 1.3 0 01-1.3 1.2H10.5a1.3 1.3 0 01-1.3-1.2l-1-9.1z"/><path d="M9 10.2c0-2.6 1.4-4.2 3-4.2s3 1.6 3 4.2"/><path d="M12 3.8v2"/><path d="M14.8 5.2l1.4-1.2"/><path d="M9.5 14.5h5"/></svg>',
    sun: '<svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.6"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6.1 6.1l1.5 1.5M16.4 16.4l1.5 1.5M17.9 6.1l-1.5 1.5M7.6 16.4l-1.5 1.5"/></svg>',
    moon: '<svg class="icon" viewBox="0 0 24 24"><path d="M19.5 13.2A7.4 7.4 0 1110.8 4.5 5.8 5.8 0 0019.5 13.2z"/></svg>',
    eye: '<svg class="icon" viewBox="0 0 24 24"><path d="M2.8 12s3.4-6.2 9.2-6.2S21.2 12 21.2 12s-3.4 6.2-9.2 6.2S2.8 12 2.8 12z"/><circle cx="12" cy="12" r="2.8"/></svg>',
    clock: '<svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.2"/><path d="M12 7.5V12l3 2"/></svg>',
    search: '<svg class="icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.2"/><path d="M16.2 16.2L20 20"/></svg>',
    spark: '<svg class="icon" viewBox="0 0 24 24"><path d="M12 3l1.4 5.2L18.5 9.5l-5.1 1.3L12 16l-1.4-5.2L5.5 9.5l5.1-1.3L12 3z"/><path d="M18.5 14.5l.6 2.2 2.2.6-2.2.6-.6 2.2-.6-2.2-2.2-.6 2.2-.6.6-2.2z"/></svg>',
    close: '<svg class="icon" viewBox="0 0 24 24"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>'
  };

  window.icon = function (name, extraClass) {
    var svg = ICONS[name] || ICONS.plate;
    if (extraClass) svg = svg.replace('class="icon"', 'class="icon ' + extraClass + '"');
    return svg;
  };

  window.foodIconName = function (name, cat) {
    var n = (name || '').toLowerCase();
    if (n.indexOf('پیتزا') !== -1 || cat === 'pizza') return 'pizza';
    if (n.indexOf('برگر') !== -1 || cat === 'burgers') return 'burger';
    if (n.indexOf('پاستا') !== -1 || n.indexOf('اسپاگتی') !== -1 || n.indexOf('پنه') !== -1 || cat === 'pasta') return 'pasta';
    if (n.indexOf('سالاد') !== -1 || n.indexOf('سزار') !== -1 || cat === 'salads') return 'salad';
    if (n.indexOf('کیک') !== -1 || n.indexOf('دسر') !== -1 || n.indexOf('تیرامیسو') !== -1 || n.indexOf('چیز') !== -1 || cat === 'desserts') return 'dessert';
    if (n.indexOf('شیک') !== -1 || n.indexOf('میلک') !== -1 || cat === 'milkshake') return 'milkshake';
    if (n.indexOf('چای') !== -1 || n.indexOf('ماسالا') !== -1 || cat === 'tea') return 'tea';
    if (n.indexOf('دمنوش') !== -1 || cat === 'herbal') return 'tea';
    if (
      n.indexOf('لاته') !== -1 || n.indexOf('موکا') !== -1 || n.indexOf('کاپو') !== -1 ||
      n.indexOf('اسپرسو') !== -1 || n.indexOf('آمریکانو') !== -1 || n.indexOf('قهوه') !== -1 ||
      cat === 'hot_drinks'
    ) return 'coffee';
    return 'plate';
  };

  window.menuJsonUrl = function () {
    var path = (window.location.pathname || '').replace(/\\/g, '/');
    if (path.indexOf('/admin') !== -1) return '../data/menu.json';
    return 'data/menu.json';
  };

  window.loadMenuData = function () {
    var url = menuJsonUrl() + '?t=' + Date.now();
    return fetch(url, { cache: 'no-store', headers: { 'Accept': 'application/json' } })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (data) {
        try {
          localStorage.setItem('bamland_menu', JSON.stringify(data));
          localStorage.setItem('bamland_menu_ts', String(Date.now()));
        } catch (e) {}
        return data;
      })
      .catch(function () {
        try {
          var cached = localStorage.getItem('bamland_menu');
          if (cached) return JSON.parse(cached);
        } catch (e) {}
        return { version: 2, gallery: [], categories: {}, items: [] };
      });
  };

  /** Call after admin changes so public pages don't show stale items */
  window.invalidateMenuCache = function () {
    try {
      localStorage.removeItem('bamland_menu');
      localStorage.removeItem('bamland_menu_ts');
    } catch (e) {}
    if (navigator.serviceWorker && navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({ type: 'PURGE_MENU' });
    }
  };

  /* Theme */
  function getPreferredTheme() {
    try {
      var saved = localStorage.getItem('bamland_theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (e) {}
    return 'dark';
  }
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('bamland_theme', theme); } catch (e) {}
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.innerHTML = theme === 'light' ? icon('moon') : icon('sun');
      btn.setAttribute('aria-label', theme === 'light' ? 'حالت تیره' : 'حالت روشن');
      btn.title = theme === 'light' ? 'حالت تیره' : 'حالت روشن';
    }
  }
  window.toggleTheme = function () {
    var cur = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  };
  applyTheme(getPreferredTheme());

  function injectIcons() {
    document.querySelectorAll('[data-i]').forEach(function (el) {
      var n = el.getAttribute('data-i');
      if (n && ICONS[n]) el.innerHTML = icon(n);
    });
  }

  function setupHeader() {
    var header = document.querySelector('.header');
    var toggle = document.querySelector('.menu-toggle');
    var mobile = document.querySelector('.nav-mobile');
    if (header) {
      var onScroll = function () {
        header.classList.toggle('scrolled', window.scrollY > 16);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
    if (toggle && mobile) {
      toggle.addEventListener('click', function () {
        var open = mobile.classList.toggle('open');
        document.body.classList.toggle('nav-open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      mobile.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          mobile.classList.remove('open');
          document.body.classList.remove('nav-open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }
    var themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () { toggleTheme(); });
      applyTheme(getPreferredTheme());
    }
  }

  function setupReveal(root) {
    var scope = root || document;
    var els = scope.querySelectorAll('.reveal, .food-card');
    if (!els.length) return;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.06, rootMargin: '0px 0px -16px 0px' });
      els.forEach(function (el, i) {
        el.style.transitionDelay = Math.min(i * 0.04, 0.35) + 's';
        io.observe(el);
      });
      setTimeout(function () {
        els.forEach(function (el) {
          if (!el.classList.contains('visible')) el.classList.add('visible');
        });
      }, 1200);
    } else {
      els.forEach(function (el) { el.classList.add('visible'); });
    }
  }

  /* Item modal */
  function ensureModal() {
    var m = document.getElementById('item-modal');
    if (m) return m;
    m = document.createElement('div');
    m.id = 'item-modal';
    m.className = 'item-modal';
    m.setAttribute('aria-hidden', 'true');
    m.innerHTML =
      '<div class="item-modal-backdrop" data-close="1"></div>' +
      '<div class="item-modal-panel" role="dialog" aria-modal="true" aria-labelledby="item-modal-title">' +
      '<button type="button" class="item-modal-close" data-close="1" aria-label="بستن">' + icon('close') + '</button>' +
      '<div class="item-modal-media" id="item-modal-media"></div>' +
      '<div class="item-modal-body">' +
      '<h3 id="item-modal-title"></h3>' +
      '<p class="item-modal-desc" id="item-modal-desc"></p>' +
      '<div class="item-modal-price" id="item-modal-price"></div>' +
      '</div></div>';
    document.body.appendChild(m);
    m.addEventListener('click', function (e) {
      var closer = e.target.closest('[data-close="1"]');
      if (closer) {
        e.preventDefault();
        closeItemModal();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeItemModal();
    });
    return m;
  }

  window.openItemModal = function (item) {
    if (!item) return;
    var m = ensureModal();
    var media = document.getElementById('item-modal-media');
    var title = document.getElementById('item-modal-title');
    var desc = document.getElementById('item-modal-desc');
    var price = document.getElementById('item-modal-price');
    var iconName = foodIconName(item.name, item.category);
    if (item.photo) {
      media.innerHTML = '<img src="' + item.photo + '" alt="' + (item.name || '').replace(/"/g, '&quot;') + '">';
    } else {
      media.innerHTML = '<div class="item-modal-icon">' + icon(iconName, 'icon-xl') + '</div>';
    }
    title.textContent = item.name || '';
    desc.textContent = item.description || '';
    desc.style.display = item.description ? '' : 'none';
    if (hasActiveDiscount(item)) {
      price.innerHTML =
        '<span class="old">' + formatPrice(item.price) + '</span>' +
        '<span class="new">' + formatPrice(finalPrice(item)) + '</span>' +
        '<span class="badge-off">' + item.discount_percent + '٪</span>';
    } else {
      price.innerHTML = '<span class="new">' + formatPrice(item.price) + '</span>';
    }
    m.classList.add('open');
    m.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    var closeBtn = m.querySelector('.item-modal-close');
    if (closeBtn) {
      closeBtn.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        closeItemModal();
      };
    }
  };

  window.closeItemModal = function () {
    var m = document.getElementById('item-modal');
    if (!m) return;
    m.classList.remove('open');
    m.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  };

  window.initGallery = function (gallery) {
    var slider = document.getElementById('gallery-slider');
    if (!slider || !gallery || !gallery.length) {
      var sec = document.getElementById('gallery');
      if (sec) sec.style.display = 'none';
      return;
    }
    var track = slider.querySelector('.gallery-track');
    var dotsWrap = slider.querySelector('.gallery-dots');
    if (!track) return;
    track.innerHTML = '';
    if (dotsWrap) dotsWrap.innerHTML = '';

    gallery.forEach(function (g, i) {
      var slide = document.createElement('div');
      slide.className = 'gallery-slide';
      var src = g.src || '';
      var alt = g.alt || g.title || 'گالری بامـ‌لند';
      slide.innerHTML =
        '<img src="' + src + '" alt="' + alt.replace(/"/g, '&quot;') + '" loading="lazy" decoding="async" onerror="this.style.opacity=0.3;this.alt=\'تصویر در دسترس نیست\'">' +
        (g.title ? '<div class="caption">' + g.title + '</div>' : '');
      track.appendChild(slide);
      if (dotsWrap) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'gallery-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', 'اسلاید ' + (i + 1));
        (function (index) {
          dot.addEventListener('click', function () { go(index); });
        })(i);
        dotsWrap.appendChild(dot);
      }
    });

    var idx = 0;
    var total = gallery.length;
    var timer = null;

    function go(n) {
      idx = ((n % total) + total) % total;
      track.style.transform = 'translate3d(' + (-idx * 100) + '%,0,0)';
      if (dotsWrap) {
        dotsWrap.querySelectorAll('.gallery-dot').forEach(function (d, i) {
          d.classList.toggle('active', i === idx);
        });
      }
    }

    var prev = slider.querySelector('.gallery-nav.prev');
    var next = slider.querySelector('.gallery-nav.next');
    if (prev) prev.addEventListener('click', function () { go(idx + 1); resetTimer(); });
    if (next) next.addEventListener('click', function () { go(idx - 1); resetTimer(); });

    function resetTimer() {
      if (timer) clearInterval(timer);
      if (total > 1) timer = setInterval(function () { go(idx + 1); }, 5500);
    }
    resetTimer();

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        if (timer) clearInterval(timer);
      } else {
        resetTimer();
      }
    });
  };

  window.renderDiscounts = function (items) {
    var wrap = document.getElementById('discount-list');
    if (!wrap) return;
    var list = (items || []).filter(function (it) {
      return it.available !== false && hasActiveDiscount(it);
    });
    if (!list.length) {
      var sec = document.getElementById('discounts');
      if (sec) sec.style.display = 'none';
      return;
    }
    wrap.innerHTML = list.map(function (it) {
      var iconName = foodIconName(it.name, it.category);
      var img = it.photo
        ? '<img src="' + it.photo + '" alt="' + (it.name || '').replace(/"/g, '&quot;') + '" loading="lazy" decoding="async">'
        : icon(iconName);
      return (
        '<div class="discount-card reveal" role="button" tabindex="0" data-item-id="' + (it.id || '') + '">' +
        '<span class="discount-badge">' + it.discount_percent + '٪ تخفیف</span>' +
        '<div class="discount-img">' + img + '</div>' +
        '<div class="discount-body"><h4>' + (it.name || '') + '</h4>' +
        '<div class="price-old">' + formatPrice(it.price) + '</div>' +
        '<div class="price-new">' + formatPrice(finalPrice(it)) + '</div></div></div>'
      );
    }).join('');
    setupReveal(wrap);
    // store for click
    wrap._items = list;
    wrap.querySelectorAll('.discount-card').forEach(function (card) {
      card.addEventListener('click', function () {
        var id = card.getAttribute('data-item-id');
        var it = (wrap._items || []).find(function (x) { return String(x.id) === String(id); });
        if (it) openItemModal(it);
      });
    });
  };


  window.initMenuSearch = function (onSearch) {
    var input = document.getElementById('menu-search-input');
    var clearBtn = document.getElementById('menu-search-clear');
    var wrap = document.querySelector('.menu-search-wrap');
    if (!input) return;
    // hydrate search icon
    var iconEl = document.querySelector('.menu-search-icon');
    if (iconEl && !iconEl.querySelector('svg')) iconEl.innerHTML = icon('search');

    var timer = null;
    function emit() {
      var v = input.value || '';
      if (clearBtn) clearBtn.hidden = !v.trim();
      if (wrap) wrap.classList.toggle('has-query', !!v.trim());
      if (onSearch) onSearch(v.trim());
    }
    input.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(emit, 160);
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        input.value = '';
        emit();
        input.blur();
      }
    });
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        input.value = '';
        emit();
        input.focus();
      });
    }
    // focus animation
    input.addEventListener('focus', function () { if (wrap) wrap.classList.add('focused'); });
    input.addEventListener('blur', function () { if (wrap) wrap.classList.remove('focused'); });
  };

  window.renderMenu = function (items, categories, containerId, categoryFilter, searchQuery) {
    var list = document.getElementById(containerId || 'menu-list');
    if (!list) return;
    var q = (searchQuery || '').toString().trim().toLowerCase();
    function isUnavailable(it) {
      return it.available === false || it.available === 0 || it.available === '0' || it.available === 'false';
    }
    var filtered = (items || []).filter(function (it) {
      if (categoryFilter && categoryFilter !== 'all' && it.category !== categoryFilter) return false;
      if (q) {
        var hay = ((it.name || '') + ' ' + (it.description || '') + ' ' + (it.keywords || '') + ' ' + (it.category || '')).toLowerCase();
        if (hay.indexOf(q) === -1) {
          var parts = String(it.keywords || '').toLowerCase().split(/[\s,،]+/).filter(Boolean);
          var tokens = q.split(/\s+/).filter(Boolean);
          var ok = parts.some(function (p) { return p.indexOf(q) !== -1 || q.indexOf(p) !== -1; });
          if (!ok && tokens.length > 1) {
            ok = tokens.every(function (t) { return hay.indexOf(t) !== -1; });
          }
          if (!ok) return false;
        }
      }
      return true;
    });
    // available first, unavailable at the end
    filtered.sort(function (a, b) {
      var ua = isUnavailable(a) ? 1 : 0;
      var ub = isUnavailable(b) ? 1 : 0;
      return ua - ub;
    });
    if (!filtered.length) {
      list.innerHTML =
        '<div class="empty-state"><div class="icon-wrap">' +
        icon(q ? 'search' : 'plate') +
        '</div><p>' + (q ? 'موردی با «' + q.replace(/</g, '') + '» پیدا نشد.' : 'هنوز آیتمی در این دسته ثبت نشده.') + '</p></div>';
      return;
    }
    list._items = filtered;
    list.innerHTML = filtered
      .map(function (it, idx) {
        var iconName = foodIconName(it.name, it.category);
        var imgHtml = it.photo
          ? '<img src="' + it.photo + '" alt="' + (it.name || '').replace(/"/g, '&quot;') + '" loading="lazy" decoding="async">'
          : icon(iconName);
        var spicy = it.spicy ? '<span class="spicy" title="تند">' + icon('flame') + '</span>' : '';
        var priceHtml = hasActiveDiscount(it)
          ? '<span class="old">' + formatPrice(it.price) + '</span><span>' + formatPrice(finalPrice(it)) + '</span><span class="badge-off">' + it.discount_percent + '٪</span>'
          : formatPrice(it.price);
        var unavail = isUnavailable(it);
        return (
          '<article class="food-card' + (unavail ? ' unavailable' : '') + '" style="--i:' + idx + '" data-cat="' + (it.category || '') + '" data-idx="' + idx + '" data-available="' + (unavail ? '0' : '1') + '">' +
          '<div class="food-img">' + imgHtml + spicy + '</div>' +
          '<div class="food-body">' +
          '<h3>' + (it.name || '') + '</h3>' +
          (it.description ? '<p class="food-desc">' + it.description + '</p>' : '') +
          '<div class="food-meta">' +
          '<div class="food-price">' + priceHtml + '</div>' +
          '<button type="button" class="btn-view" data-idx="' + idx + '" aria-label="مشاهده ' + (it.name || '') + '">' +
          icon('eye') + '<span>مشاهده</span></button>' +
          '</div></div>' + (unavail ? '<span class="unavail-ribbon" aria-label="ناموجود">ناموجود</span>' : '') + '</article>'
        );
      })
      .join('');
    setupReveal(list);
    list.querySelectorAll('.btn-view').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var idx = parseInt(btn.getAttribute('data-idx'), 10);
        var it = (list._items || [])[idx];
        if (it) openItemModal(it);
      });
    });
    list.querySelectorAll('.food-card').forEach(function (card) {
      card.addEventListener('click', function (e) {
        if (e.target.closest('.btn-view')) return;
        var idx = parseInt(card.getAttribute('data-idx'), 10);
        var it = (list._items || [])[idx];
        if (it) openItemModal(it);
      });
    });
  };

  window.buildTabs = function (categories, order, containerId, onSelect) {
    var wrap = document.getElementById(containerId || 'menu-tabs');
    if (!wrap) return;
    var cats = order || Object.keys(categories || {});
    var html = '<button type="button" class="menu-tab active" data-cat="all">همه</button>';
    cats.forEach(function (id) {
      var c = categories[id];
      if (c) html += '<button type="button" class="menu-tab" data-cat="' + id + '">' + c.name + '</button>';
    });
    wrap.innerHTML = html;
    wrap.querySelectorAll('.menu-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        wrap.querySelectorAll('.menu-tab').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        if (onSelect) onSelect(btn.getAttribute('data-cat'));
      });
    });
  };

  var deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    var btn = document.getElementById('install-btn');
    if (btn) {
      btn.hidden = false;
      btn.classList.add('install-visible');
    }
  });
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('#install-btn');
    if (!btn || !deferredPrompt) return;
    deferredPrompt.prompt();
    deferredPrompt.userChoice.finally(function () {
      deferredPrompt = null;
      btn.hidden = true;
    });
  });
  window.addEventListener('appinstalled', function () {
    var btn = document.getElementById('install-btn');
    if (btn) btn.hidden = true;
  });

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function () {
      var swUrl = 'sw.js';
      try {
        var path = (window.location.pathname || '/')
          .replace(/\/admin\/?$/, '/')
          .replace(/[^/]+\.html$/i, '');
        if (path.slice(-1) !== '/') path += '/';
        swUrl = path + 'sw.js';
      } catch (e) {}
      navigator.serviceWorker.register(swUrl).catch(function () {});
    });
  }

  
  /* PWA install toast — 30s, minimal */
  function showInstallToast() {
    try {
      if (window.matchMedia('(display-mode: standalone)').matches) return;
      if (navigator.standalone) return;
      if (localStorage.getItem('bamland_install_dismissed') === '1') return;
      if (document.getElementById('install-toast')) return;
    } catch (e) {}

    var toast = document.createElement('div');
    toast.id = 'install-toast';
    toast.className = 'install-toast';
    toast.setAttribute('role', 'dialog');
    toast.innerHTML =
      '<div class="install-toast-icon">' + icon('spark') + '</div>' +
      '<div class="install-toast-body">' +
      '<strong>نصب منوی بامـ‌لند</strong>' +
      '<span>دسترسی سریع مثل اپ، بدون فروشگاه</span>' +
      '</div>' +
      '<div class="install-toast-actions">' +
      '<button type="button" class="it-install">نصب</button>' +
      '<button type="button" class="it-close" aria-label="بستن">' + icon('close') + '</button>' +
      '</div>';
    document.body.appendChild(toast);

    requestAnimationFrame(function () {
      requestAnimationFrame(function () { toast.classList.add('show'); });
    });

    function dismiss(permanent) {
      toast.classList.remove('show');
      setTimeout(function () { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 500);
      if (permanent) {
        try { localStorage.setItem('bamland_install_dismissed', '1'); } catch (e) {}
      }
    }

    toast.querySelector('.it-close').addEventListener('click', function () { dismiss(true); });
    toast.querySelector('.it-install').addEventListener('click', function () {
      if (window.deferredPrompt) {
        window.deferredPrompt.prompt();
        window.deferredPrompt.userChoice.then(function () {
          window.deferredPrompt = null;
          dismiss(true);
        });
      } else {
        // iOS / unsupported: just dismiss and show soft tip
        dismiss(true);
        alert('برای نصب: از منوی مرورگر گزینه «افزودن به صفحه اصلی» را بزنید.');
      }
    });

    // auto hide after 12s if ignored
    setTimeout(function () {
      if (toast.classList.contains('show')) dismiss(false);
    }, 12000);
  }

  // Capture beforeinstallprompt early
  window.deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    window.deferredPrompt = e;
  });


  
  /* Fancy dual cursor + scroll progress + back-to-top */
  (function () {
    var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scroll progress
    var bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    var back = document.createElement('button');
    back.type = 'button';
    back.className = 'back-top';
    back.setAttribute('aria-label', 'بازگشت به بالا');
    back.innerHTML = icon('arrowDown'); // will rotate
    document.body.appendChild(back);
    back.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    function onScroll() {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? window.scrollY / h : 0;
      bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, p)) + ')';
      if (window.scrollY > 420) back.classList.add('show');
      else back.classList.remove('show');
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (!fine || reduce) return;

    var dot = document.createElement('div');
    var ring = document.createElement('div');
    dot.className = 'cursor-dot';
    ring.className = 'cursor-ring';
    document.body.appendChild(ring);
    document.body.appendChild(dot);
    document.body.classList.add('has-cursor');

    var mx = window.innerWidth / 2, my = window.innerHeight / 2;
    var rx = mx, ry = my;
    var raf = 0;

    function loop() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px) translate(-50%,-50%)';
      dot.style.transform = 'translate(' + mx + 'px,' + my + 'px) translate(-50%,-50%)';
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);

    window.addEventListener('mousemove', function (e) {
      mx = e.clientX;
      my = e.clientY;
    }, { passive: true });

    function isInteractive(el) {
      if (!el || el === document.body || el === document.documentElement) return false;
      var tag = (el.tagName || '').toLowerCase();
      if (tag === 'a' || tag === 'button' || tag === 'input' || tag === 'textarea' || tag === 'select' || tag === 'label' || tag === 'summary') return true;
      if (el.classList && (el.classList.contains('food-card') || el.classList.contains('menu-tab') || el.classList.contains('menu-launch-card') || el.classList.contains('btn-view') || el.classList.contains('info-card') || el.classList.contains('discount-card'))) return true;
      if (el.getAttribute && el.getAttribute('role') === 'button') return true;
      return false;
    }

    document.addEventListener('mouseover', function (e) {
      var t = e.target;
      var hot = isInteractive(t) || (t.closest && t.closest('a, button, .food-card, .menu-tab, .menu-launch-card, .btn-view, .info-card, .discount-card, input, select, textarea, summary'));
      document.body.classList.toggle('cursor-hover', !!hot);
    });
    document.addEventListener('mousedown', function () { document.body.classList.add('cursor-down'); });
    document.addEventListener('mouseup', function () { document.body.classList.remove('cursor-down'); });
    document.addEventListener('mouseleave', function () {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    });
    document.addEventListener('mouseenter', function () {
      dot.style.opacity = '';
      ring.style.opacity = '';
    });
  })();


  document.addEventListener('DOMContentLoaded', function () {
    setTimeout(showInstallToast, 10000);

    injectIcons();
    setupHeader();
    setupReveal();
    ensureModal();
  });
})();
