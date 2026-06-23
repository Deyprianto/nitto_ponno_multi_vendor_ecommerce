/* =============================================
   Nitto Ponno – Main JavaScript
   Dark Mode | Language | Cart | Wishlist | UI
   ============================================= */

'use strict';

// ─── State ───────────────────────────────────────
const SS = {
  lang: localStorage.getItem('ss_lang') || 'en',
  theme: localStorage.getItem('ss_theme') || 'light',
  cart: JSON.parse(localStorage.getItem('ss_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('ss_wishlist') || '[]'),
};

// ─── Init ─────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(SS.theme);
  applyLang(SS.lang);
  updateCartBadge();
  updateWishlistBadge();
  initNavbarScroll();
  initBackToTop();
  initDarkToggle();
  initLangToggle();
  initMobileMenu();
  initSearchBox();
  initTooltips();
  animateOnScroll();
  initCountdownTimers();
});

// ─── Theme ────────────────────────────────────────
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  SS.theme = theme;
  localStorage.setItem('ss_theme', theme);
  const icons = document.querySelectorAll('[data-theme-icon]');
  icons.forEach(el => {
    el.className = el.className.replace(/bi-sun|bi-moon/g, '');
    el.classList.add(theme === 'dark' ? 'bi-sun' : 'bi-moon');
  });
  const tooltips = document.querySelectorAll('[data-theme-tooltip]');
  tooltips.forEach(el => el.setAttribute('title', theme === 'dark' ? (LANG[SS.lang]['nav.light_mode'] || 'Light Mode') : (LANG[SS.lang]['nav.dark_mode'] || 'Dark Mode')));
}

function toggleTheme() {
  applyTheme(SS.theme === 'dark' ? 'light' : 'dark');
}

function initDarkToggle() {
  document.querySelectorAll('[data-dark-toggle]').forEach(btn => {
    btn.addEventListener('click', toggleTheme);
  });
}

// ─── Language ─────────────────────────────────────
function applyLang(lang) {
  SS.lang = lang;
  localStorage.setItem('ss_lang', lang);
  document.body.classList.toggle('lang-bn', lang === 'bn');
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (LANG[lang] && LANG[lang][key]) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = LANG[lang][key];
      } else {
        el.textContent = LANG[lang][key];
      }
    }
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (LANG[lang] && LANG[lang][key]) el.placeholder = LANG[lang][key];
  });
  // Update lang button text
  document.querySelectorAll('[data-lang-label]').forEach(el => {
    el.textContent = lang === 'en' ? 'বাংলা' : 'English';
  });
}

function toggleLang() {
  applyLang(SS.lang === 'en' ? 'bn' : 'en');
}

function initLangToggle() {
  document.querySelectorAll('[data-lang-toggle]').forEach(btn => {
    btn.addEventListener('click', toggleLang);
  });
}

// ─── Cart ─────────────────────────────────────────
function saveCart() {
  localStorage.setItem('ss_cart', JSON.stringify(SS.cart));
  updateCartBadge();
}

function updateCartBadge() {
  const count = SS.cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('[data-cart-count]').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? '' : 'none';
  });
}

function addToCart(product) {
  const existing = SS.cart.find(i => i.id === product.id);
  if (existing) {
    existing.qty += product.qty || 1;
  } else {
    SS.cart.push({ ...product, qty: product.qty || 1 });
  }
  saveCart();
  showToast(LANG[SS.lang]['general.added_cart'] || 'Added to cart!', 'success');
}

function removeFromCart(productId) {
  SS.cart = SS.cart.filter(i => i.id !== productId);
  saveCart();
}

function updateCartQty(productId, qty) {
  const item = SS.cart.find(i => i.id === productId);
  if (item) {
    item.qty = Math.max(1, qty);
    saveCart();
  }
}

function getCartTotal() {
  return SS.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
}

// Add to cart button handler
document.addEventListener('click', function(e) {
  const btn = e.target.closest('[data-add-cart]');
  if (btn) {
    const product = {
      id: btn.getAttribute('data-product-id') || Date.now(),
      name: btn.getAttribute('data-product-name') || 'Product',
      price: parseFloat(btn.getAttribute('data-product-price')) || 0,
      image: btn.getAttribute('data-product-image') || '',
      vendor: btn.getAttribute('data-product-vendor') || '',
    };
    addToCart(product);
    btn.classList.add('btn-success-flash');
    setTimeout(() => btn.classList.remove('btn-success-flash'), 600);
  }
});

// ─── Wishlist ──────────────────────────────────────
function saveWishlist() {
  localStorage.setItem('ss_wishlist', JSON.stringify(SS.wishlist));
  updateWishlistBadge();
}

function updateWishlistBadge() {
  document.querySelectorAll('[data-wishlist-count]').forEach(el => {
    el.textContent = SS.wishlist.length;
    el.style.display = SS.wishlist.length > 0 ? '' : 'none';
  });
}

function toggleWishlist(product) {
  const idx = SS.wishlist.findIndex(i => i.id === product.id);
  if (idx > -1) {
    SS.wishlist.splice(idx, 1);
    saveWishlist();
    showToast(LANG[SS.lang]['general.removed_wishlist'] || 'Removed from wishlist', 'warning');
    return false;
  } else {
    SS.wishlist.push(product);
    saveWishlist();
    showToast(LANG[SS.lang]['general.added_wishlist'] || 'Added to wishlist!', 'success');
    return true;
  }
}

function isInWishlist(productId) {
  return SS.wishlist.some(i => i.id === productId);
}

// Wishlist button handler
document.addEventListener('click', function(e) {
  const btn = e.target.closest('[data-toggle-wishlist]');
  if (btn) {
    const product = {
      id: btn.getAttribute('data-product-id') || Date.now(),
      name: btn.getAttribute('data-product-name') || 'Product',
      price: parseFloat(btn.getAttribute('data-product-price')) || 0,
      image: btn.getAttribute('data-product-image') || '',
    };
    const isAdded = toggleWishlist(product);
    btn.classList.toggle('active', isAdded);
    const icon = btn.querySelector('i');
    if (icon) {
      icon.className = isAdded ? 'bi bi-heart-fill' : 'bi bi-heart';
    }
  }
});

// Init wishlist button states
function initWishlistBtns() {
  document.querySelectorAll('[data-toggle-wishlist]').forEach(btn => {
    const id = btn.getAttribute('data-product-id');
    if (id && isInWishlist(id)) {
      btn.classList.add('active');
      const icon = btn.querySelector('i');
      if (icon) icon.className = 'bi bi-heart-fill';
    }
  });
}

// ─── Toast ────────────────────────────────────────
function showToast(message, type = 'primary', duration = 3000) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { primary: 'bi-bell', success: 'bi-check-circle-fill', error: 'bi-x-circle-fill', warning: 'bi-exclamation-triangle-fill' };
  const toast = document.createElement('div');
  toast.className = `toast-item ${type !== 'primary' ? type : ''}`;
  toast.innerHTML = `
    <i class="bi ${icons[type] || icons.primary} toast-icon ${type}"></i>
    <span class="toast-text">${message}</span>
    <button class="toast-close" onclick="this.parentElement.remove()"><i class="bi bi-x"></i></button>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(30px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ─── Navbar Scroll ────────────────────────────────
function initNavbarScroll() {
  const navbar = document.querySelector('.ss-navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}

// ─── Back to Top ──────────────────────────────────
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ─── Mobile Menu ──────────────────────────────────
function initMobileMenu() {
  const toggleBtn = document.querySelector('[data-mobile-menu-toggle]');
  const sidebar = document.querySelector('.dash-sidebar');
  const overlay = document.querySelector('.mobile-sidebar-overlay');
  if (!toggleBtn || !sidebar) return;
  toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay?.classList.toggle('open');
  });
  overlay?.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
  });
}

// ─── Search ───────────────────────────────────────
function initSearchBox() {
  const input = document.querySelector('.search-box input');
  if (!input) return;
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      const query = input.value.trim();
      if (query) window.location.href = `../products/index.html?q=${encodeURIComponent(query)}`;
    }
  });
  document.querySelector('.search-box .search-btn')?.addEventListener('click', () => {
    const query = input.value.trim();
    if (query) window.location.href = `../products/index.html?q=${encodeURIComponent(query)}`;
  });
  document.querySelector('.search-box .img-search-btn')?.addEventListener('click', () => {
    window.location.href = '../search/image-search.html';
  });
}

// ─── Animate on Scroll ────────────────────────────
function animateOnScroll() {
  const elements = document.querySelectorAll('[data-aos]');
  if (!elements.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  elements.forEach(el => observer.observe(el));
}

// ─── Countdown Timer ──────────────────────────────
function initCountdownTimers() {
  document.querySelectorAll('[data-countdown]').forEach(el => {
    const endTime = new Date(el.getAttribute('data-countdown')).getTime();
    function update() {
      const now = Date.now();
      const diff = endTime - now;
      if (diff <= 0) { el.innerHTML = '<span>Sale Ended</span>'; return; }
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      const hEl = el.querySelector('[data-hours]');
      const mEl = el.querySelector('[data-minutes]');
      const sEl = el.querySelector('[data-seconds]');
      if (hEl) hEl.textContent = String(h).padStart(2, '0');
      if (mEl) mEl.textContent = String(m).padStart(2, '0');
      if (sEl) sEl.textContent = String(s).padStart(2, '0');
    }
    update();
    setInterval(update, 1000);
  });
}

// ─── Tooltips ─────────────────────────────────────
function initTooltips() {
  if (typeof bootstrap !== 'undefined') {
    document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => new bootstrap.Tooltip(el));
  }
}

// ─── Utility Helpers ──────────────────────────────
function formatPrice(amount) {
  return '৳' + amount.toLocaleString('en-BD');
}

function truncate(str, n = 50) {
  return str.length > n ? str.slice(0, n) + '...' : str;
}

function debounce(fn, delay = 300) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(LANG[SS.lang]['general.copied'] || 'Copied!', 'success', 1500);
  });
}

// ─── Filter Collapse ──────────────────────────────
document.addEventListener('click', function(e) {
  const header = e.target.closest('.filter-group-title');
  if (header) {
    const group = header.parentElement;
    const body = group.querySelector('.filter-group-body');
    if (body) {
      body.style.display = body.style.display === 'none' ? '' : 'none';
      header.querySelector('.filter-toggle-icon')?.classList.toggle('bi-chevron-up');
      header.querySelector('.filter-toggle-icon')?.classList.toggle('bi-chevron-down');
    }
  }
});

// ─── Cart Quantity Controls ────────────────────────
document.addEventListener('click', function(e) {
  if (e.target.closest('[data-qty-decrease]')) {
    const wrap = e.target.closest('.cart-item-qty-control');
    const valEl = wrap?.querySelector('.qty-value');
    if (valEl) {
      const newVal = Math.max(1, parseInt(valEl.textContent) - 1);
      valEl.textContent = newVal;
      const productId = e.target.closest('[data-item-id]')?.getAttribute('data-item-id');
      if (productId) updateCartQty(productId, newVal);
      refreshCartUI?.();
    }
  }
  if (e.target.closest('[data-qty-increase]')) {
    const wrap = e.target.closest('.cart-item-qty-control');
    const valEl = wrap?.querySelector('.qty-value');
    if (valEl) {
      const newVal = parseInt(valEl.textContent) + 1;
      valEl.textContent = newVal;
      const productId = e.target.closest('[data-item-id]')?.getAttribute('data-item-id');
      if (productId) updateCartQty(productId, newVal);
      refreshCartUI?.();
    }
  }
});

// ─── Price Range Slider ───────────────────────────
document.querySelectorAll('.price-range-input').forEach(input => {
  input.addEventListener('input', function() {
    const min = document.querySelector('#priceMin');
    const max = document.querySelector('#priceMax');
    const minVal = document.querySelector('[data-price-min-label]');
    const maxVal = document.querySelector('[data-price-max-label]');
    if (minVal && min) minVal.textContent = '৳' + parseInt(min.value).toLocaleString();
    if (maxVal && max) maxVal.textContent = '৳' + parseInt(max.value).toLocaleString();
  });
});

// ─── Quick View Modal ─────────────────────────────
document.addEventListener('click', function(e) {
  const btn = e.target.closest('[data-quick-view]');
  if (btn) {
    const modal = document.querySelector('#quickViewModal');
    if (modal) {
      const overlay = modal.closest('.ss-modal-overlay');
      overlay?.classList.add('open');
    }
  }
  if (e.target.classList.contains('ss-modal-overlay') || e.target.classList.contains('ss-modal-close')) {
    document.querySelectorAll('.ss-modal-overlay').forEach(o => o.classList.remove('open'));
  }
});

// ─── Image Preview Upload ─────────────────────────
function initImageUpload(inputId, previewId) {
  const input = document.getElementById(inputId);
  const preview = document.getElementById(previewId);
  if (!input || !preview) return;
  input.addEventListener('change', function() {
    preview.innerHTML = '';
    [...this.files].forEach((file, i) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const div = document.createElement('div');
        div.className = 'img-preview-item';
        div.innerHTML = `<img src="${e.target.result}" alt="preview"><button class="img-preview-remove" onclick="this.parentElement.remove()"><i class="bi bi-x"></i></button>`;
        preview.appendChild(div);
      };
      reader.readAsDataURL(file);
    });
  });
}

// ─── Table Sort ───────────────────────────────────
document.querySelectorAll('.ss-table th[data-sort]').forEach(th => {
  th.style.cursor = 'pointer';
  th.addEventListener('click', function() {
    const table = this.closest('table');
    const col = [...this.parentElement.children].indexOf(this);
    const rows = [...table.querySelectorAll('tbody tr')];
    const asc = this.dataset.sortDir !== 'asc';
    this.dataset.sortDir = asc ? 'asc' : 'desc';
    rows.sort((a, b) => {
      const aText = a.cells[col]?.textContent.trim() || '';
      const bText = b.cells[col]?.textContent.trim() || '';
      return asc ? aText.localeCompare(bText) : bText.localeCompare(aText);
    });
    const tbody = table.querySelector('tbody');
    rows.forEach(r => tbody.appendChild(r));
  });
});

// ─── Star Rating Input ────────────────────────────
document.querySelectorAll('.star-rating-input').forEach(container => {
  const stars = container.querySelectorAll('[data-star]');
  stars.forEach((star, i) => {
    star.addEventListener('mouseover', () => stars.forEach((s, j) => s.classList.toggle('active', j <= i)));
    star.addEventListener('mouseout', () => {
      const val = parseInt(container.dataset.value || 0);
      stars.forEach((s, j) => s.classList.toggle('active', j < val));
    });
    star.addEventListener('click', () => {
      container.dataset.value = i + 1;
      const hiddenInput = document.querySelector(`#${container.dataset.for}`);
      if (hiddenInput) hiddenInput.value = i + 1;
    });
  });
});

// ─── Lazy Load Images ─────────────────────────────
if ('IntersectionObserver' in window) {
  const lazyImages = document.querySelectorAll('img[data-src]');
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imageObserver.unobserve(img);
      }
    });
  });
  lazyImages.forEach(img => imageObserver.observe(img));
}
