/* Vendor & Admin Shared Dashboard Sidebar */
function buildSidebar(role='vendor'){
  const base = role==='vendor' ? '../' : '../';
  const prefix = role==='vendor' ? '../vendor/' : '../admin/';
  const vendorLinks = `
    <div class="dash-nav-section">MAIN</div>
    <a href="${prefix}dashboard.html" class="dash-nav-item"><i class="bi bi-speedometer2"></i>Dashboard</a>
    <a href="${prefix}products.html" class="dash-nav-item"><i class="bi bi-box-seam"></i>My Products</a>
    <a href="${prefix}product-form.html" class="dash-nav-item"><i class="bi bi-plus-circle"></i>Add Product</a>
    <div class="dash-nav-section">ORDERS</div>
    <a href="${prefix}orders.html" class="dash-nav-item"><i class="bi bi-bag-check"></i>All Orders</a>
    <div class="dash-nav-section">STORE</div>
    <a href="${prefix}shop-profile.html" class="dash-nav-item"><i class="bi bi-shop"></i>Shop Profile</a>
    <a href="${prefix}coupons.html" class="dash-nav-item"><i class="bi bi-ticket-perforated"></i>Coupons</a>
    <div class="dash-nav-section">ANALYTICS</div>
    <a href="${prefix}reports.html" class="dash-nav-item"><i class="bi bi-bar-chart-line"></i>Sales Reports</a>
    <div class="dash-nav-section">ACCOUNT</div>
    <a href="${base}store/index.html" class="dash-nav-item" target="_blank"><i class="bi bi-eye"></i>View My Store</a>
    <a href="${base}auth/login.html" class="dash-nav-item" style="color:var(--cta)"><i class="bi bi-box-arrow-right"></i>Logout</a>`;
  const adminLinks = `
    <div class="dash-nav-section">OVERVIEW</div>
    <a href="${prefix}dashboard.html" class="dash-nav-item"><i class="bi bi-speedometer2"></i>Dashboard</a>
    <div class="dash-nav-section">USERS</div>
    <a href="${prefix}users.html" class="dash-nav-item"><i class="bi bi-people"></i>Manage Users</a>
    <a href="${prefix}vendors.html" class="dash-nav-item"><i class="bi bi-shop"></i>Vendors <span class="dash-badge">3</span></a>
    <div class="dash-nav-section">CATALOG</div>
    <a href="${prefix}categories.html" class="dash-nav-item"><i class="bi bi-tag"></i>Categories</a>
    <a href="${prefix}products.html" class="dash-nav-item"><i class="bi bi-box-seam"></i>Products</a>
    <div class="dash-nav-section">TRANSACTIONS</div>
    <a href="${prefix}orders.html" class="dash-nav-item"><i class="bi bi-bag-check"></i>Orders</a>
    <a href="${prefix}payments.html" class="dash-nav-item"><i class="bi bi-credit-card"></i>Payments</a>
    <div class="dash-nav-section">ANALYTICS</div>
    <a href="${prefix}reports.html" class="dash-nav-item"><i class="bi bi-bar-chart"></i>Reports</a>
    <div class="dash-nav-section">SYSTEM</div>
    <a href="${base}auth/login.html" class="dash-nav-item" style="color:var(--cta)"><i class="bi bi-box-arrow-right"></i>Logout</a>`;
  const avatarImg = role==='vendor'
    ? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&q=80'
    : 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=80&q=80';
  const name = role==='vendor' ? 'TechZone BD' : 'Admin User';
  const badge = role==='vendor' ? '✅ Verified Vendor' : '🛡️ Super Admin';
  return `
  <aside class="dash-sidebar" id="dashSidebar">
    <div class="dash-sidebar-brand">
      <a href="${base}index.html" style="font-size:1.3rem;font-weight:800;text-decoration:none">Nitto<span style="color:var(--accent)">Ponno</span></a>
      <button class="d-xl-none" onclick="closeSidebar()" style="background:none;border:none;color:var(--text-muted);font-size:1.2rem;cursor:pointer;padding:4px"><i class="bi bi-x-lg"></i></button>
    </div>
    <div class="dash-sidebar-user">
      <img src="${avatarImg}" alt="${name}" class="dash-user-avatar">
      <div class="dash-user-name">${name}</div>
      <div class="dash-user-role">${badge}</div>
    </div>
    <nav class="dash-sidebar-nav">
      ${role==='vendor' ? vendorLinks : adminLinks}
    </nav>
  </aside>
  <div class="dash-sidebar-overlay" id="sidebarOverlay" onclick="closeSidebar()"></div>`;
}

function buildDashTopbar(title, breadcrumb=''){
  return `
  <div class="dash-topbar">
    <div class="dash-topbar-left">
      <button class="dash-menu-toggle" onclick="openSidebar()"><i class="bi bi-list"></i></button>
      <div>
        <div class="dash-page-title">${title}</div>
        ${breadcrumb ? `<div style="font-size:.75rem;color:var(--text-muted)">${breadcrumb}</div>` : ''}
      </div>
    </div>
    <div class="dash-topbar-right">
      <button class="topbar-lang-btn" data-lang-toggle><span data-lang-label>বাংলা</span></button>
      <button class="dark-toggle" data-dark-toggle><i class="bi bi-moon" data-theme-icon></i></button>
      <button class="nav-icon-btn" style="position:relative" onclick="showToast('3 new notifications','primary')">
        <i class="bi bi-bell"></i>
        <span style="position:absolute;top:2px;right:2px;width:8px;height:8px;background:var(--cta);border-radius:50%;border:2px solid var(--bg)"></span>
      </button>
    </div>
  </div>`;
}

function highlightNav(){
  const path = window.location.pathname;
  document.querySelectorAll('.dash-nav-item').forEach(a=>{
    if(path.includes(a.getAttribute('href')?.split('/').pop()?.replace('.html',''))){a.classList.add('active');}
  });
}

function openSidebar(){document.getElementById('dashSidebar').classList.add('open');document.getElementById('sidebarOverlay').classList.add('show');}
function closeSidebar(){document.getElementById('dashSidebar').classList.remove('open');document.getElementById('sidebarOverlay').classList.remove('show');}

document.addEventListener('DOMContentLoaded',()=>{highlightNav();});
