/* =============================================
   Nitto Ponno – Shared Navbar & Footer Component
   Call injectNavbar(depth) and injectFooter(depth)
   depth = number of folder levels from root (0=root, 1=auth/, vendor/ etc.)
   ============================================= */

function injectNavbar(depth = 1) {
  const base = '../'.repeat(depth);
  const navHTML = `
  <!-- Topbar -->
  <div class="topbar d-none d-lg-block">
    <div class="container">
      <div class="d-flex align-items-center justify-content-between">
        <div class="d-flex align-items-center gap-4" style="font-size:.78rem">
          <span>📞 01643799230</span>
          <span>✉️ supportnittoponno@gmail.com</span>
        </div>
        <div class="topbar-right">
          <span data-i18n="topbar.save_app">Save More on App</span>
          <a href="${base}vendor/register.html" data-i18n="nav.sell">Sell on Nitto Ponno</a>
          <a href="#" data-i18n="topbar.help">Help &amp; Support</a>
          <a href="${base}auth/login.html" data-i18n="nav.login">Login</a>
          <a href="${base}auth/register.html" data-i18n="nav.register">Register</a>
          <button class="topbar-lang-btn" data-lang-toggle><span data-lang-label>বাংলা</span></button>
        </div>
      </div>
    </div>
  </div>
  <!-- Navbar -->
  <nav class="ss-navbar">
    <div class="container">
      <div class="d-flex align-items-center gap-3 py-2">
        <a href="${base}index.html" class="navbar-brand-logo me-1">Nitto<span>Ponno</span></a>
        <div class="d-none d-lg-block">
          <div class="dropdown">
            <button class="category-mega-btn" data-bs-toggle="dropdown"><i class="bi bi-grid-3x3-gap-fill"></i> <span data-i18n="nav.categories">Categories</span> <i class="bi bi-chevron-down" style="font-size:.7rem"></i></button>
            <ul class="dropdown-menu shadow-lg border-0" style="min-width:260px;border-radius:var(--radius-lg);background:var(--card);padding:8px">
              ${['Electronics','Fashion','Home &amp; Living','Beauty','Sports','Books','Toys &amp; Kids','Food &amp; Grocery','Automotive','Health'].map(c=>`<li><a class="dropdown-item d-flex align-items-center gap-2 py-2" href="${base}products/index.html" style="border-radius:var(--radius-md);color:var(--text);font-size:.85rem">${c}</a></li>`).join('')}
            </ul>
          </div>
        </div>
        <div class="search-box flex-grow-1" style="max-width:520px">
          <i class="bi bi-search search-icon"></i>
          <input type="text" data-i18n-placeholder="nav.search_placeholder" placeholder="Search products, brands, vendors..." onkeypress="if(event.key==='Enter'&&this.value.trim())window.location.href='${base}products/index.html?q='+encodeURIComponent(this.value.trim())">
          <button class="img-search-btn" onclick="window.location.href='${base}search/image-search.html'" title="Search by image"><i class="bi bi-camera"></i></button>
          <button class="search-btn" onclick="window.location.href='${base}products/index.html'" data-i18n="general.search">Search</button>
        </div>
        <div class="nav-actions">
          <button class="dark-toggle" data-dark-toggle><i class="bi bi-moon" data-theme-icon></i></button>
          <button class="d-lg-none topbar-lang-btn" data-lang-toggle style="background:var(--primary-alpha);border-color:var(--border);color:var(--primary)"><span data-lang-label>বাংলা</span></button>
          <a href="${base}wishlist/index.html" class="nav-icon-btn"><i class="bi bi-heart"></i><span class="badge" data-wishlist-count style="display:none">0</span></a>
          <a href="${base}cart/index.html" class="nav-icon-btn"><i class="bi bi-bag"></i><span class="badge" data-cart-count style="display:none">0</span></a>
          <div class="dropdown">
            <button class="nav-user-btn" data-bs-toggle="dropdown"><i class="bi bi-person-circle"></i><span class="d-none d-md-inline ms-1" data-i18n="nav.login">Login</span><i class="bi bi-chevron-down ms-1" style="font-size:.65rem"></i></button>
            <ul class="dropdown-menu dropdown-menu-end shadow-lg border-0" style="border-radius:var(--radius-lg);background:var(--card);padding:8px;min-width:190px">
              <li><a class="dropdown-item py-2" href="${base}auth/login.html" style="border-radius:var(--radius-md);color:var(--text);font-size:.85rem"><i class="bi bi-box-arrow-in-right me-2 text-primary"></i>Login</a></li>
              <li><a class="dropdown-item py-2" href="${base}auth/register.html" style="border-radius:var(--radius-md);color:var(--text);font-size:.85rem"><i class="bi bi-person-plus me-2 text-primary"></i>Register</a></li>
              <li><hr class="dropdown-divider" style="border-color:var(--border-light)"></li>
              <li><a class="dropdown-item py-2" href="${base}customer/profile.html" style="border-radius:var(--radius-md);color:var(--text);font-size:.85rem"><i class="bi bi-person me-2"></i>My Profile</a></li>
              <li><a class="dropdown-item py-2" href="${base}customer/orders.html" style="border-radius:var(--radius-md);color:var(--text);font-size:.85rem"><i class="bi bi-bag-check me-2"></i>My Orders</a></li>
              <li><a class="dropdown-item py-2" href="${base}vendor/dashboard.html" style="border-radius:var(--radius-md);color:var(--text);font-size:.85rem"><i class="bi bi-shop me-2"></i>Vendor Dashboard</a></li>
              <li><a class="dropdown-item py-2" href="${base}admin/dashboard.html" style="border-radius:var(--radius-md);color:var(--text);font-size:.85rem"><i class="bi bi-shield-check me-2"></i>Admin Panel</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </nav>
  <!-- Category Nav -->
  <div class="category-nav d-none d-lg-block">
    <div class="container">
      <ul>
        <li><a href="${base}products/index.html">All</a></li>
        <li><a href="${base}products/index.html">Electronics</a></li>
        <li><a href="${base}products/index.html">Fashion</a></li>
        <li><a href="${base}products/index.html">Home &amp; Living</a></li>
        <li><a href="${base}products/index.html">Beauty</a></li>
        <li><a href="${base}products/index.html">Sports</a></li>
        <li><a href="${base}products/index.html">Books</a></li>
        <li><a href="${base}search/image-search.html"><i class="bi bi-camera me-1"></i>Image Search</a></li>
        <li><a href="${base}vendor/register.html" style="color:var(--accent);font-weight:700"><i class="bi bi-shop me-1"></i>Sell on Nitto Ponno</a></li>
      </ul>
    </div>
  </div>`;
  const placeholder = document.getElementById('navbar-placeholder');
  if (placeholder) placeholder.outerHTML = navHTML;
  else document.body.insertAdjacentHTML('afterbegin', navHTML);
}

function injectFooter(depth = 1) {
  const base = '../'.repeat(depth);
  const footerHTML = `
  <footer class="ss-footer">
    <div class="container">
      <div class="row g-4">
        <div class="col-lg-4">
          <div class="footer-brand">Nitto Ponno</div>
          <p class="footer-desc">Bangladesh's premier multi-vendor e-commerce marketplace. Connecting buyers and sellers with trust and amazing deals.</p>
          <div class="footer-social">
            <a href="#" class="social-btn"><i class="bi bi-facebook"></i></a>
            <a href="#" class="social-btn"><i class="bi bi-instagram"></i></a>
            <a href="#" class="social-btn"><i class="bi bi-twitter-x"></i></a>
            <a href="#" class="social-btn"><i class="bi bi-youtube"></i></a>
            <a href="#" class="social-btn"><i class="bi bi-whatsapp"></i></a>
          </div>
        </div>
        <div class="col-6 col-lg-2">
          <div class="footer-heading">Shop</div>
          <ul class="footer-links">
            <li><a href="${base}products/index.html"><i class="bi bi-chevron-right"></i> All Products</a></li>
            <li><a href="${base}search/image-search.html"><i class="bi bi-chevron-right"></i> Image Search</a></li>
            <li><a href="${base}wishlist/index.html"><i class="bi bi-chevron-right"></i> Wishlist</a></li>
            <li><a href="${base}cart/index.html"><i class="bi bi-chevron-right"></i> Cart</a></li>
          </ul>
        </div>
        <div class="col-6 col-lg-2">
          <div class="footer-heading">Account</div>
          <ul class="footer-links">
            <li><a href="${base}auth/login.html"><i class="bi bi-chevron-right"></i> Login</a></li>
            <li><a href="${base}auth/register.html"><i class="bi bi-chevron-right"></i> Register</a></li>
            <li><a href="${base}customer/profile.html"><i class="bi bi-chevron-right"></i> My Profile</a></li>
            <li><a href="${base}customer/orders.html"><i class="bi bi-chevron-right"></i> My Orders</a></li>
          </ul>
        </div>
        <div class="col-6 col-lg-2">
          <div class="footer-heading">Vendor</div>
          <ul class="footer-links">
            <li><a href="${base}vendor/register.html"><i class="bi bi-chevron-right"></i> Become Vendor</a></li>
            <li><a href="${base}vendor/dashboard.html"><i class="bi bi-chevron-right"></i> Vendor Dashboard</a></li>
            <li><a href="${base}admin/dashboard.html"><i class="bi bi-chevron-right"></i> Admin Panel</a></li>
          </ul>
        </div>
        <div class="col-6 col-lg-2">
          <div class="footer-heading">Support</div>
          <ul class="footer-links">
            <li><a href="${base}customer/track-order.html"><i class="bi bi-chevron-right"></i> Track Order</a></li>
            <li><a href="#"><i class="bi bi-chevron-right"></i> Help Center</a></li>
            <li><a href="#"><i class="bi bi-chevron-right"></i> Returns Policy</a></li>
          </ul>
          <div style="margin-top:12px;font-size:.78rem;color:var(--text-muted)">
            <div class="mb-1">📞 01643799230</div>
            <div>✉️ supportnittoponno@gmail.com</div>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="footer-copy">© 2026 Nitto Ponno. All rights reserved. Made with ❤️ in Bangladesh.</div>
        <div class="payment-icons">
          <div class="payment-icon">bKash</div><div class="payment-icon">Nagad</div>
          <div class="payment-icon">VISA</div><div class="payment-icon">MC</div><div class="payment-icon">COD</div>
        </div>
      </div>
    </div>
  </footer>
  <button class="back-to-top" id="backToTop"><i class="bi bi-chevron-up"></i></button>`;
  const placeholder = document.getElementById('footer-placeholder');
  if (placeholder) placeholder.outerHTML = footerHTML;
  else document.body.insertAdjacentHTML('beforeend', footerHTML);
}
