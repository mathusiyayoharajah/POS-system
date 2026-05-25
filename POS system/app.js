/**
 * ApexPOS Pro - Core Application Logic
 * Standard OOP & State Management, Persistence, Vector Rendering
 */

// --- Initial Mock Database Constants ---
const DEFAULT_PRODUCTS = [
  { id: 'p1', name: 'Gourmet Latte', sku: 'CAF-LAT-01', category: 'Coffee', cost: 1.10, price: 4.50, stock: 45, minStock: 10, image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=60' },
  { id: 'p2', name: 'Nitro Cold Brew', sku: 'CAF-COL-02', category: 'Coffee', cost: 0.90, price: 5.00, stock: 32, minStock: 8, image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&auto=format&fit=crop&q=60' },
  { id: 'p3', name: 'Classic Espresso Double', sku: 'CAF-ESP-03', category: 'Coffee', cost: 0.50, price: 3.25, stock: 60, minStock: 15, image: 'https://images.unsplash.com/photo-1510701172264-dcdc942e5a4e?w=500&auto=format&fit=crop&q=60' },
  { id: 'p4', name: 'Caramel Macchiato', sku: 'CAF-MAC-04', category: 'Coffee', cost: 1.30, price: 5.50, stock: 8, minStock: 10, image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=500&auto=format&fit=crop&q=60' }, // Low stock
  { id: 'p5', name: 'Ceremonial Matcha Latte', sku: 'DRK-MAT-01', category: 'Teas & Drinks', cost: 1.50, price: 5.75, stock: 24, minStock: 8, image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=500&auto=format&fit=crop&q=60' },
  { id: 'p6', name: 'Organic Peach Iced Tea', sku: 'DRK-PCH-02', category: 'Teas & Drinks', cost: 0.70, price: 4.25, stock: 30, minStock: 10, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&auto=format&fit=crop&q=60' },
  { id: 'p7', name: 'Fresh Orange Juice', sku: 'DRK-ORG-03', category: 'Teas & Drinks', cost: 0.90, price: 4.75, stock: 18, minStock: 5, image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=500&auto=format&fit=crop&q=60' },
  { id: 'p8', name: 'Butter Croissant', sku: 'BAK-CRO-01', category: 'Bakery', cost: 0.80, price: 3.50, stock: 25, minStock: 6, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&auto=format&fit=crop&q=60' },
  { id: 'p9', name: 'Blueberry Cheesecake', sku: 'BAK-CHK-02', category: 'Bakery', cost: 1.60, price: 6.50, stock: 3, minStock: 5, image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&auto=format&fit=crop&q=60' }, // Low stock
  { id: 'p10', name: 'Artisan Avocado Toast', sku: 'BAK-AVO-03', category: 'Bakery', cost: 2.20, price: 9.50, stock: 15, minStock: 5, image: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?w=500&auto=format&fit=crop&q=60' },
  { id: 'p11', name: 'Apex Insulated Mug', sku: 'MER-MUG-01', category: 'Merchandise', cost: 5.50, price: 18.00, stock: 14, minStock: 4, image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=60' },
  { id: 'p12', name: 'Single Origin Beans (250g)', sku: 'MER-BNS-02', category: 'Merchandise', cost: 6.00, price: 14.50, stock: 0, minStock: 5, image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=500&auto=format&fit=crop&q=60' } // Out of stock
];

const DEFAULT_CUSTOMERS = [
  { id: 'c1', name: 'Sarah Jenkins', phone: '+1 (555) 012-3456', email: 'sarah.j@gmail.com', points: 145, spent: 342.50, joined: '2025-10-14' },
  { id: 'c2', name: 'David Lee', phone: '+1 (555) 345-6789', email: 'dlee.tech@yahoo.com', points: 38, spent: 85.00, joined: '2026-02-18' },
  { id: 'c3', name: 'Emily Ross', phone: '+1 (555) 789-0123', email: 'emily.ross@design.co', points: 310, spent: 780.25, joined: '2024-05-11' },
  { id: 'c4', name: 'Marcus Miller', phone: '+1 (555) 890-4321', email: 'marcus.m@millercpas.com', points: 12, spent: 25.50, joined: '2026-05-01' }
];

const DEFAULT_SETTINGS = {
  storeName: 'Apex Cafe & Roastery',
  currency: '$',
  phone: '+1 (555) 892-7489',
  email: 'hello@apexroastery.com',
  address: '128 Brew Street, Downtown, Suite 100',
  taxRate: 8.0,
  loyaltyRatio: 1.0, // 1 point per $ spent
  defaultDiscount: 0
};

// Generates some mock transactions spanning the last 12 hours to display on the chart right away!
const generateMockTransactions = () => {
  const transactions = [];
  const paymentMethods = ['Cash', 'Card', 'Wallet'];
  const now = new Date();
  
  // Create 8 realistic transactions
  for (let i = 8; i > 0; i--) {
    const timeOffset = new Date(now.getTime() - i * 1.5 * 60 * 60 * 1000); // every 1.5 hours
    const payment = paymentMethods[Math.floor(Math.random() * paymentMethods.length)];
    const id = 'TXN-' + Math.floor(100000 + Math.random() * 900000);
    const subtotal = Number((10 + Math.random() * 30).toFixed(2));
    const tax = Number((subtotal * 0.08).toFixed(2));
    const total = Number((subtotal + tax).toFixed(2));
    
    // Choose customer
    const custId = Math.random() > 0.3 ? 'c' + Math.ceil(Math.random() * 4) : null;
    const custName = custId ? DEFAULT_CUSTOMERS.find(c => c.id === custId).name : 'Walk-in Customer';
    
    transactions.push({
      id,
      timestamp: timeOffset.toISOString(),
      items: [
        { id: 'p1', name: 'Gourmet Latte', price: 4.50, qty: 2, subtotal: 9.00, notes: '' },
        { id: 'p8', name: 'Butter Croissant', price: 3.50, qty: 1, subtotal: 3.50, notes: 'Warm' }
      ],
      subtotal,
      discount: 0,
      tax,
      total,
      paymentMethod: payment,
      customerId: custId,
      customerName: custName,
      clerkName: 'John Doe'
    });
  }
  return transactions;
};

// --- App State ---
let state = {
  products: [],
  customers: [],
  transactions: [],
  settings: {},
  cart: [],
  selectedCustomer: null,
  activeView: 'dashboard',
  activeSettingsPanel: 'store',
  theme: 'dark'
};

// --- Initialization Engine ---
const initApp = () => {
  // 1. Load configuration and states from LocalStorage or initialize with mock defaults
  state.products = JSON.parse(localStorage.getItem('apex_pos_products')) || DEFAULT_PRODUCTS;
  state.customers = JSON.parse(localStorage.getItem('apex_pos_customers')) || DEFAULT_CUSTOMERS;
  state.settings = JSON.parse(localStorage.getItem('apex_pos_settings')) || DEFAULT_SETTINGS;
  state.transactions = JSON.parse(localStorage.getItem('apex_pos_transactions')) || generateMockTransactions();
  state.theme = localStorage.getItem('apex_pos_theme') || 'dark';

  // Apply visual theme
  document.body.setAttribute('data-theme', state.theme);
  const themeIcon = document.getElementById('theme-toggle-icon');
  if (themeIcon) {
    themeIcon.setAttribute('data-lucide', state.theme === 'dark' ? 'sun' : 'moon');
  }

  // Set default settings forms
  document.getElementById('settings-store-name').value = state.settings.storeName;
  document.getElementById('settings-currency').value = state.settings.currency;
  document.getElementById('settings-store-phone').value = state.settings.phone;
  document.getElementById('settings-store-email').value = state.settings.email;
  document.getElementById('settings-store-address').value = state.settings.address;
  document.getElementById('settings-tax-rate').value = state.settings.taxRate;
  document.getElementById('settings-loyalty-ratio').value = state.settings.loyaltyRatio;
  document.getElementById('settings-default-discount').value = state.settings.defaultDiscount;

  // Start ticking clock
  startClock();

  // Populate dynamic filters
  populateProductCategoriesFilter();

  // Render dynamic segments
  refreshUI();

  // Initialize icon replacements
  lucide.createIcons();
};

// --- Save States Routine ---
const saveStateToStorage = () => {
  localStorage.setItem('apex_pos_products', JSON.stringify(state.products));
  localStorage.setItem('apex_pos_customers', JSON.stringify(state.customers));
  localStorage.setItem('apex_pos_settings', JSON.stringify(state.settings));
  localStorage.setItem('apex_pos_transactions', JSON.stringify(state.transactions));
  localStorage.setItem('apex_pos_theme', state.theme);
};

// --- Refresh all View Components ---
const refreshUI = () => {
  // Update inventory low-stock tags
  updateStockIndicators();
  
  // Render based on active view
  if (state.activeView === 'dashboard') {
    renderDashboard();
  } else if (state.activeView === 'register') {
    renderRegisterCatalog();
    renderCart();
  } else if (state.activeView === 'inventory') {
    renderInventoryTable();
  } else if (state.activeView === 'customers') {
    renderCustomersTable();
  }
};

// --- Ticking Clock Module ---
const startClock = () => {
  const clockEl = document.getElementById('header-clock');
  const options = { 
    weekday: 'short', 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric', 
    hour: 'numeric', 
    minute: '2-digit', 
    second: '2-digit',
    hour12: true 
  };
  
  const tick = () => {
    const d = new Date();
    clockEl.textContent = d.toLocaleString('en-US', options);
  };
  
  tick();
  setInterval(tick, 1000);
};

// --- Screen View Switcher ---
const switchView = (viewName) => {
  // Hide active containers
  document.querySelectorAll('.view-container').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  
  // Show new container
  const viewEl = document.getElementById(`view-${viewName}`);
  if (viewEl) {
    viewEl.classList.add('active');
  }
  
  const navEl = document.getElementById(`nav-${viewName}`);
  if (navEl) {
    navEl.classList.add('active');
  }
  
  // Update title
  const titles = {
    dashboard: 'Dashboard Overview',
    register: 'Point of Sale Terminal',
    inventory: 'Inventory & Stock Hub',
    customers: 'Customer Loyalty Database',
    settings: 'System Configuration'
  };
  document.getElementById('current-view-title').textContent = titles[viewName] || 'POS System';
  
  // Show register SKU search box only in Register Screen
  const searchContainer = document.getElementById('header-search-container');
  if (searchContainer) {
    searchContainer.style.display = viewName === 'register' ? 'block' : 'none';
  }
  
  state.activeView = viewName;
  refreshUI();
  lucide.createIcons();
};

// --- Theme Toggler ---
const toggleTheme = () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  document.body.setAttribute('data-theme', state.theme);
  
  const themeIcon = document.getElementById('theme-toggle-icon');
  if (themeIcon) {
    themeIcon.setAttribute('data-lucide', state.theme === 'dark' ? 'sun' : 'moon');
  }
  
  saveStateToStorage();
  lucide.createIcons();
  showToast('Theme updated successfully', 'success');
  
  if (state.activeView === 'dashboard') {
    renderDashboard();
  }
};

// --- Toast Dispatcher ---
const showToast = (message, type = 'success') => {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const iconName = type === 'success' ? 'check-circle' : type === 'danger' ? 'x-circle' : 'alert-triangle';
  
  toast.innerHTML = `
    <i data-lucide="${iconName}" style="width: 18px; height: 18px;"></i>
    <span class="toast-message">${message}</span>
  `;
  
  container.appendChild(toast);
  lucide.createIcons();
  
  // Slide out after 3.5 seconds
  setTimeout(() => {
    toast.style.animation = 'slideInRight 0.3s ease reverse forwards';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3500);
};

// --- Dynamic Categories Filters Populator ---
const populateProductCategoriesFilter = () => {
  const categories = [...new Set(state.products.map(p => p.category))];
  
  // Inventory category filters
  const invCatFilter = document.getElementById('inventory-category-filter');
  invCatFilter.innerHTML = '<option value="all">All Categories</option>';
  categories.forEach(cat => {
    invCatFilter.innerHTML += `<option value="${cat}">${cat}</option>`;
  });
  
  // Product creation modal categories
  const prodModalCat = document.getElementById('product-modal-category');
  prodModalCat.innerHTML = '';
  categories.forEach(cat => {
    prodModalCat.innerHTML += `<option value="${cat}">${cat}</option>`;
  });
};

// --- Global Low Stock Badge Manager ---
const updateStockIndicators = () => {
  const lowStockItems = state.products.filter(p => p.stock <= p.minStock);
  const badge = document.getElementById('sidebar-low-stock-badge');
  const kpiEl = document.getElementById('kpi-low-stock');
  
  if (badge) {
    if (lowStockItems.length > 0) {
      badge.style.display = 'block';
      badge.textContent = lowStockItems.length;
    } else {
      badge.style.display = 'none';
    }
  }
  
  if (kpiEl) {
    kpiEl.textContent = `${lowStockItems.length} items`;
  }
};

const showLowStockToastAlert = () => {
  const lowStockItems = state.products.filter(p => p.stock <= p.minStock);
  if (lowStockItems.length === 0) {
    showToast('All inventory items have healthy stock levels!', 'success');
  } else {
    showToast(`Attention: ${lowStockItems.length} items have fallen below their warning thresholds!`, 'warning');
  }
};


// ==========================================================================
// VIEW CODE: DASHBOARD / ANALYTICS
// ==========================================================================
const renderDashboard = () => {
  // 1. Calculate KPI Metrics
  const todayStr = new Date().toISOString().split('T')[0];
  const todayTransactions = state.transactions.filter(t => t.timestamp.startsWith(todayStr));
  
  const todaySalesVal = todayTransactions.reduce((sum, t) => sum + t.total, 0);
  const transCountVal = todayTransactions.length;
  const avgTicketVal = transCountVal > 0 ? (todaySalesVal / transCountVal) : 0;
  
  document.getElementById('kpi-today-sales').textContent = `${state.settings.currency}${todaySalesVal.toFixed(2)}`;
  document.getElementById('kpi-transaction-count').textContent = transCountVal;
  document.getElementById('kpi-avg-ticket').textContent = `${state.settings.currency}${avgTicketVal.toFixed(2)}`;
  
  // 2. Render SVG Hourly Analytics Chart
  renderAnalyticsChart();
  
  // 3. Render Popular Items Table
  renderPopularItemsWidget();
  
  // 4. Render Recent Transactions Table
  renderRecentTransactionsWidget();
};

const renderAnalyticsChart = () => {
  const container = document.getElementById('sales-chart-container');
  const filter = document.getElementById('sales-chart-filter').value;
  
  let labels = [];
  let values = [];
  
  if (filter === 'today') {
    // 2-hour slots spanning 8 AM to 10 PM
    labels = ['8AM', '10AM', '12PM', '2PM', '4PM', '6PM', '8PM', '10PM'];
    values = [45.50, 120.00, 310.50, 220.00, 185.75, 412.00, 230.25, 95.00];
    
    // Supplement with active live transactions made today
    const todayStr = new Date().toISOString().split('T')[0];
    const todayTXNs = state.transactions.filter(t => t.timestamp.startsWith(todayStr));
    
    todayTXNs.forEach(txn => {
      const hour = new Date(txn.timestamp).getHours();
      let slotIdx = 0;
      if (hour >= 8 && hour < 10) slotIdx = 0;
      else if (hour >= 10 && hour < 12) slotIdx = 1;
      else if (hour >= 12 && hour < 14) slotIdx = 2;
      else if (hour >= 14 && hour < 16) slotIdx = 3;
      else if (hour >= 16 && hour < 18) slotIdx = 4;
      else if (hour >= 18 && hour < 20) slotIdx = 5;
      else if (hour >= 20 && hour < 22) slotIdx = 6;
      else slotIdx = 7;
      
      values[slotIdx] += txn.total;
    });
  } else {
    // Past 7 Days
    labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    values = [420.50, 510.00, 480.25, 620.00, 890.50, 1150.00, 980.25];
    
    // Add current live store transactions
    const now = new Date();
    state.transactions.forEach(txn => {
      const txnDate = new Date(txn.timestamp);
      const diffDays = Math.floor((now - txnDate) / (1000 * 60 * 60 * 24));
      if (diffDays >= 0 && diffDays < 7) {
        const idx = 6 - diffDays;
        if (idx >= 0 && idx < 7) {
          values[idx] += txn.total;
        }
      }
    });
  }
  
  // Generate highly premium responsive SVG polyline rendering
  const width = container.clientWidth || 600;
  const height = 240;
  const padding = 40;
  
  const maxVal = Math.max(...values, 100) * 1.15;
  const xRatio = (width - padding * 2) / (labels.length - 1);
  const yRatio = (height - padding * 2) / maxVal;
  
  // Calculate coordinates points
  const points = values.map((val, idx) => {
    const x = padding + idx * xRatio;
    const y = height - padding - val * yRatio;
    return { x, y, value: val, label: labels[idx] };
  });
  
  const polylinePoints = points.map(p => `${p.x},${p.y}`).join(' ');
  const areaPoints = `${padding},${height - padding} ` + points.map(p => `${p.x},${p.y}`).join(' ') + ` ${width - padding},${height - padding}`;
  
  // Generate Grid lines
  let horizontalGridLines = '';
  const gridDivisions = 4;
  for (let i = 0; i <= gridDivisions; i++) {
    const yVal = (maxVal / gridDivisions) * i;
    const yCoord = height - padding - yVal * yRatio;
    horizontalGridLines += `
      <line x1="${padding}" y1="${yCoord}" x2="${width - padding}" y2="${yCoord}" stroke="var(--border-color)" stroke-width="1" stroke-dasharray="4"/>
      <text x="${padding - 8}" y="${yCoord + 4}" font-size="10" fill="var(--text-muted)" text-anchor="end">${state.settings.currency}${Math.round(yVal)}</text>
    `;
  }
  
  // Render full SVG String
  let svgContent = `
    <svg class="chart-svg" width="100%" height="100%" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">
      <defs>
        <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--accent-primary)" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="var(--accent-primary)" stop-opacity="0.0"/>
        </linearGradient>
      </defs>
      
      <!-- Horizontal grids -->
      ${horizontalGridLines}
      
      <!-- Gradient area fill -->
      <polygon points="${areaPoints}" fill="url(#chartGradient)"/>
      
      <!-- Chart line -->
      <polyline points="${polylinePoints}" fill="none" stroke="var(--accent-primary)" stroke-width="3" stroke-linecap="round"/>
      
      <!-- Interactive Dots and Labels -->
      ${points.map((p, idx) => `
        <circle cx="${p.x}" cy="${p.y}" r="5" fill="var(--bg-surface-solid)" stroke="var(--accent-primary)" stroke-width="3" 
                style="cursor: pointer" onmouseover="showChartTooltip(event, '${p.label}', ${p.value})" onmouseout="hideChartTooltip()"/>
        <text x="${p.x}" y="${height - 12}" font-size="11" font-weight="500" fill="var(--text-muted)" text-anchor="middle">${p.label}</text>
      `).join('')}
    </svg>
    <div id="chart-bubble-tooltip" class="chart-tooltip"></div>
  `;
  
  container.innerHTML = svgContent;
  
  // Render category breakdown donut visual in secondary chart container
  renderCategoryDonutWidget();
};

window.showChartTooltip = (event, label, val) => {
  const tooltip = document.getElementById('chart-bubble-tooltip');
  if (tooltip) {
    tooltip.style.opacity = '1';
    tooltip.innerHTML = `<strong>${label}</strong><br/>Sales: ${state.settings.currency}${val.toFixed(2)}`;
    
    // Position bubble relative to hover coordinates
    const containerRect = document.getElementById('sales-chart-container').getBoundingClientRect();
    const x = event.clientX - containerRect.left + 10;
    const y = event.clientY - containerRect.top - 50;
    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${y}px`;
  }
};

window.hideChartTooltip = () => {
  const tooltip = document.getElementById('chart-bubble-tooltip');
  if (tooltip) tooltip.style.opacity = '0';
};

const renderCategoryDonutWidget = () => {
  const container = document.getElementById('category-chart-container');
  
  // Get sales grouped by category
  const catSales = {};
  state.products.forEach(p => { catSales[p.category] = 0; });
  
  state.transactions.forEach(t => {
    t.items.forEach(itm => {
      // Find category of the item
      const prod = state.products.find(p => p.id === itm.id);
      const catName = prod ? prod.category : 'General';
      if (!catSales[catName]) catSales[catName] = 0;
      catSales[catName] += itm.subtotal;
    });
  });
  
  const total = Object.values(catSales).reduce((sum, v) => sum + v, 0) || 1;
  const colors = ['#6366f1', '#10b981', '#f59e0b', '#8b5cf6', '#3b82f6'];
  
  let html = `<div style="display: flex; flex-direction: column; width: 100%; gap: 14px; padding-top: 10px;">`;
  
  Object.entries(catSales).forEach(([cat, val], idx) => {
    const percent = ((val / total) * 100).toFixed(0);
    const col = colors[idx % colors.length];
    
    html += `
      <div style="display: flex; flex-direction: column; gap: 6px;">
        <div style="display: flex; justify-content: space-between; font-size: 12px;">
          <span style="font-weight: 500; display: inline-flex; align-items: center; gap: 6px;">
            <span style="width: 8px; height: 8px; border-radius: 50%; background-color: ${col}; display: inline-block;"></span>
            ${cat}
          </span>
          <span style="font-weight: 700; color: var(--text-primary);">${percent}% (${state.settings.currency}${val.toFixed(2)})</span>
        </div>
        <div style="width: 100%; height: 6px; background-color: var(--border-color); border-radius: 3px; overflow: hidden;">
          <div style="width: ${percent}%; height: 100%; background-color: ${col}; border-radius: 3px;"></div>
        </div>
      </div>
    `;
  });
  
  html += `</div>`;
  container.innerHTML = html;
};

const renderPopularItemsWidget = () => {
  const tbody = document.getElementById('dashboard-popular-products');
  tbody.innerHTML = '';
  
  // Calculate top sales qty per product
  const soldQty = {};
  state.transactions.forEach(t => {
    t.items.forEach(itm => {
      soldQty[itm.id] = (soldQty[itm.id] || 0) + itm.qty;
    });
  });
  
  // Sort and pick top 4 items
  const popular = [...state.products]
    .map(p => ({ ...p, sold: soldQty[p.id] || 0 }))
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 4);
    
  popular.forEach(p => {
    let badgeClass = 'stock-green';
    let badgeTxt = 'Healthy';
    if (p.stock === 0) {
      badgeClass = 'stock-red';
      badgeTxt = 'Out of Stock';
    } else if (p.stock <= p.minStock) {
      badgeClass = 'stock-amber';
      badgeTxt = 'Low Stock';
    }
    
    tbody.innerHTML += `
      <tr>
        <td>
          <div style="display: flex; align-items: center; gap: 10px;">
            <img src="${p.image}" style="width: 32px; height: 32px; border-radius: 6px; object-fit: cover;">
            <span style="font-weight: 600;">${p.name}</span>
          </div>
        </td>
        <td>${p.category}</td>
        <td>${state.settings.currency}${p.price.toFixed(2)}</td>
        <td style="font-weight: 700;">${p.sold} sold</td>
        <td><span class="table-badge ${badgeClass}">${badgeTxt}</span></td>
      </tr>
    `;
  });
};

const renderRecentTransactionsWidget = () => {
  const tbody = document.getElementById('dashboard-recent-transactions');
  tbody.innerHTML = '';
  
  // Show last 4 orders
  const recent = state.transactions.slice(-4).reverse();
  
  if (recent.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: var(--text-muted)">No transactions recorded today.</td></tr>';
    return;
  }
  
  recent.forEach(t => {
    const time = new Date(t.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    tbody.innerHTML += `
      <tr>
        <td style="font-family: monospace; font-weight: 600; color: var(--accent-primary);">${t.id}</td>
        <td>${t.customerName}</td>
        <td style="font-weight: 700;">${state.settings.currency}${t.total.toFixed(2)}</td>
        <td>${t.paymentMethod}</td>
        <td>${time}</td>
      </tr>
    `;
  });
};


// ==========================================================================
// VIEW CODE: REGISTER (SALES REGION)
// ==========================================================================
let currentRegisterCategory = 'all';

const renderRegisterCatalog = () => {
  // Render Category pills Selector
  const categories = ['all', ...new Set(state.products.map(p => p.category))];
  const catBar = document.getElementById('register-category-bar');
  catBar.innerHTML = '';
  
  categories.forEach(cat => {
    const isActive = cat === currentRegisterCategory ? 'active' : '';
    const label = cat === 'all' ? 'All Items' : cat;
    catBar.innerHTML += `
      <div class="category-tab ${isActive}" onclick="setRegisterCategory('${cat}')">
        <span>${label}</span>
      </div>
    `;
  });
  
  // Render Product Catalog grid based on selected category & active search query
  const grid = document.getElementById('register-product-grid');
  grid.innerHTML = '';
  
  const searchInput = document.getElementById('sku-barcode-search').value.toLowerCase().trim();
  
  const filtered = state.products.filter(p => {
    const matchesCat = currentRegisterCategory === 'all' || p.category === currentRegisterCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchInput) || p.sku.toLowerCase().includes(searchInput);
    return matchesCat && matchesSearch;
  });
  
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 260px; color: var(--text-muted); gap: 12px;">
        <i data-lucide="package-search" style="width: 48px; height: 48px; stroke-width: 1;"></i>
        <span>No matching products found in database.</span>
      </div>
    `;
    lucide.createIcons();
    return;
  }
  
  filtered.forEach(p => {
    let stockClass = 'in-stock';
    let stockLabel = `${p.stock} in stock`;
    if (p.stock === 0) {
      stockClass = 'out-of-stock';
      stockLabel = 'Out of Stock';
    } else if (p.stock <= p.minStock) {
      stockClass = 'low-stock';
      stockLabel = 'Low Stock';
    }
    
    grid.innerHTML += `
      <div class="product-card" onclick="addToCart('${p.id}')">
        <span class="stock-badge ${stockClass}">${stockLabel}</span>
        <div class="product-image-container">
          <img class="product-image" src="${p.image}" alt="${p.name}">
        </div>
        <div class="product-info">
          <span class="product-tag">${p.category}</span>
          <span class="product-title">${p.name}</span>
          <div class="product-footer">
            <span class="product-price">${state.settings.currency}${p.price.toFixed(2)}</span>
            <button class="add-card-btn">
              <i data-lucide="plus" style="width: 16px; height: 16px;"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  });
  lucide.createIcons();
};

const setRegisterCategory = (categoryName) => {
  currentRegisterCategory = categoryName;
  renderRegisterCatalog();
};

const handleRegisterSearch = (val) => {
  renderRegisterCatalog();
};

// --- Cart Operations ---
const addToCart = (productId) => {
  const prod = state.products.find(p => p.id === productId);
  if (!prod) return;
  
  if (prod.stock <= 0) {
    showToast(`Sorry! ${prod.name} is completely out of stock and cannot be added.`, 'danger');
    return;
  }
  
  // Check if item already exists in active cart
  const cartItemIdx = state.cart.findIndex(itm => itm.id === productId && itm.notes === '');
  
  if (cartItemIdx > -1) {
    // Check if adding exceeds current stock levels
    if (state.cart[cartItemIdx].qty + 1 > prod.stock) {
      showToast(`Cannot add! Only ${prod.stock} units of ${prod.name} are available in stock.`, 'danger');
      return;
    }
    state.cart[cartItemIdx].qty += 1;
    state.cart[cartItemIdx].subtotal = Number((state.cart[cartItemIdx].qty * state.cart[cartItemIdx].price).toFixed(2));
  } else {
    // Add new item line
    state.cart.push({
      id: prod.id,
      name: prod.name,
      price: prod.price,
      image: prod.image,
      qty: 1,
      subtotal: prod.price,
      discount: 0, // item discount %
      notes: ''
    });
  }
  
  renderCart();
  showToast(`${prod.name} added to cart`, 'success');
};

const adjustCartQty = (idx, amount) => {
  const cartItem = state.cart[idx];
  const prod = state.products.find(p => p.id === cartItem.id);
  
  if (!cartItem || !prod) return;
  
  const targetQty = cartItem.qty + amount;
  if (targetQty <= 0) {
    // Delete item line
    const deletedName = cartItem.name;
    state.cart.splice(idx, 1);
    showToast(`${deletedName} removed from cart`, 'success');
  } else {
    // Validate stock levels
    if (targetQty > prod.stock) {
      showToast(`Only ${prod.stock} units of ${prod.name} are available in stock.`, 'danger');
      return;
    }
    cartItem.qty = targetQty;
    const baseVal = cartItem.qty * cartItem.price;
    const disc = cartItem.discount / 100;
    cartItem.subtotal = Number((baseVal * (1 - disc)).toFixed(2));
  }
  
  renderCart();
};

const clearCart = () => {
  if (state.cart.length === 0) return;
  state.cart = [];
  state.selectedCustomer = null;
  
  renderCart();
  showToast('Active cart cleared', 'success');
};

// Calculates subtotal, tax, discount totals and renders items
const renderCart = () => {
  const container = document.getElementById('cart-items-container');
  
  if (state.cart.length === 0) {
    container.innerHTML = `
      <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; color: var(--text-muted); gap: 12px;">
        <i data-lucide="shopping-bag" style="width: 48px; height: 48px; stroke-width: 1;"></i>
        <span>Cart is empty. Select products.</span>
      </div>
    `;
    document.getElementById('cart-checkout-btn').disabled = true;
    document.getElementById('cart-subtotal').textContent = `${state.settings.currency}0.00`;
    document.getElementById('cart-tax').textContent = `${state.settings.currency}0.00`;
    document.getElementById('cart-total').textContent = `${state.settings.currency}0.00`;
    document.getElementById('cart-discount-row').style.display = 'none';
    document.getElementById('cart-item-count').textContent = '0';
    unlinkCustomer(null);
    lucide.createIcons();
    return;
  }
  
  container.innerHTML = '';
  let subtotal = 0;
  let totalDiscounts = 0;
  let itemCount = 0;
  
  state.cart.forEach((itm, idx) => {
    const rawVal = itm.qty * itm.price;
    const discountVal = rawVal * (itm.discount / 100);
    subtotal += rawVal;
    totalDiscounts += discountVal;
    itemCount += itm.qty;
    
    const displayPrice = itm.discount > 0 
      ? `<span style="text-decoration: line-through; opacity: 0.5;">${state.settings.currency}${rawVal.toFixed(2)}</span> ${state.settings.currency}${itm.subtotal.toFixed(2)}`
      : `${state.settings.currency}${itm.subtotal.toFixed(2)}`;
      
    const notesText = itm.notes ? `<span class="cart-item-note">* Note: ${itm.notes}</span>` : '';
    
    container.innerHTML += `
      <div class="cart-item">
        <img class="cart-item-image" src="${itm.image}" alt="">
        <div class="cart-item-details">
          <span class="cart-item-title" onclick="openModifierDrawer(${idx})">${itm.name}</span>
          <span class="cart-item-price-row">${state.settings.currency}${itm.price.toFixed(2)} each</span>
          ${notesText}
        </div>
        <div class="cart-item-controls">
          <div class="qty-counter">
            <button class="qty-btn" onclick="adjustCartQty(${idx}, -1)">-</button>
            <span class="qty-val">${itm.qty}</span>
            <button class="qty-btn" onclick="adjustCartQty(${idx}, 1)">+</button>
          </div>
          <span class="cart-item-final-price">${displayPrice}</span>
        </div>
      </div>
    `;
  });
  
  // Global Store Settings Calculations
  const finalSubtotal = subtotal - totalDiscounts;
  const taxRate = state.settings.taxRate;
  const tax = Number((finalSubtotal * (taxRate / 100)).toFixed(2));
  const finalTotal = Number((finalSubtotal + tax).toFixed(2));
  
  document.getElementById('cart-subtotal').textContent = `${state.settings.currency}${subtotal.toFixed(2)}`;
  
  if (totalDiscounts > 0) {
    document.getElementById('cart-discount-row').style.display = 'flex';
    document.getElementById('cart-discount-badge').textContent = `Total Disc.`;
    document.getElementById('cart-discount-value').textContent = `-${state.settings.currency}${totalDiscounts.toFixed(2)}`;
  } else {
    document.getElementById('cart-discount-row').style.display = 'none';
  }
  
  document.getElementById('cart-tax-rate').textContent = taxRate.toFixed(1);
  document.getElementById('cart-tax').textContent = `${state.settings.currency}${tax.toFixed(2)}`;
  document.getElementById('cart-total').textContent = `${state.settings.currency}${finalTotal.toFixed(2)}`;
  document.getElementById('cart-item-count').textContent = itemCount;
  
  document.getElementById('cart-checkout-btn').disabled = false;
  lucide.createIcons();
};

// --- Customer Assignation Modal Flow ---
const openCustomerSelectionModal = () => {
  document.getElementById('customer-select-modal').classList.add('active');
  searchCustomersModal('');
};

const searchCustomersModal = (val) => {
  const query = val.toLowerCase().trim();
  const list = document.getElementById('customer-modal-list');
  list.innerHTML = '';
  
  const filtered = state.customers.filter(c => 
    c.name.toLowerCase().includes(query) || c.phone.includes(query)
  );
  
  if (filtered.length === 0) {
    list.innerHTML = `<span style="text-align: center; font-size: 12px; color: var(--text-muted); padding: 20px;">No registered profiles found.</span>`;
    return;
  }
  
  filtered.forEach(c => {
    list.innerHTML += `
      <div style="background-color: rgba(255, 255, 255, 0.02); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 12px; display: flex; justify-content: space-between; align-items: center; cursor: pointer; transition: all 0.2s ease" onclick="assignCustomer('${c.id}')" class="quick-cash-btn">
        <div style="display: flex; align-items: center; gap: 10px;">
          <div class="selected-customer-avatar">${c.name.charAt(0)}</div>
          <div style="display: flex; flex-direction: column; text-align: left;">
            <span style="font-weight: 600; font-size: 13px;">${c.name}</span>
            <span style="font-size: 11px; color: var(--text-muted)">${c.phone} | ${c.email || 'No Email'}</span>
          </div>
        </div>
        <div style="text-align: right;">
          <span class="customer-loyalty-pts">${c.points} Pts</span>
        </div>
      </div>
    `;
  });
};

const assignCustomer = (customerId) => {
  const cust = state.customers.find(c => c.id === customerId);
  if (!cust) return;
  
  state.selectedCustomer = cust;
  
  const selector = document.getElementById('cart-selected-customer');
  selector.innerHTML = `
    <div class="selected-customer-avatar">${cust.name.charAt(0)}</div>
    <div style="display: flex; flex-direction: column; text-align: left;">
      <span style="font-weight: 600; font-size: 13px;">${cust.name}</span>
      <span class="customer-loyalty-pts"><i data-lucide="award" style="width: 12px; height: 12px; display: inline-block;"></i> ${cust.points} Points Available</span>
    </div>
  `;
  
  document.getElementById('remove-customer-btn').style.display = 'block';
  closeModal('customer-select-modal');
  lucide.createIcons();
  showToast(`Linked customer ${cust.name}`, 'success');
};

const unlinkCustomer = (e) => {
  if (e) e.stopPropagation(); // prevent modal opening
  
  state.selectedCustomer = null;
  const selector = document.getElementById('cart-selected-customer');
  selector.innerHTML = `
    <i data-lucide="user-plus" style="width: 18px; height: 18px; color: var(--text-muted)"></i>
    <span class="customer-subtext">Link Customer Profile...</span>
  `;
  document.getElementById('remove-customer-btn').style.display = 'none';
  lucide.createIcons();
};


// --- Cart Item Modifiers Drawer Manager ---
const openModifierDrawer = (cartIdx) => {
  const itm = state.cart[cartIdx];
  if (!itm) return;
  
  document.getElementById('mod-cart-index').value = cartIdx;
  document.getElementById('mod-item-img').src = itm.image;
  document.getElementById('mod-item-title').textContent = itm.name;
  document.getElementById('mod-item-base-price').textContent = `Base price: ${state.settings.currency}${itm.price.toFixed(2)}`;
  
  document.getElementById('mod-item-qty').value = itm.qty;
  document.getElementById('mod-item-discount').value = itm.discount || '';
  document.getElementById('mod-item-notes').value = itm.notes;
  
  document.getElementById('item-modifier-drawer-overlay').style.display = 'block';
  document.getElementById('item-modifier-drawer').classList.add('active');
};

const closeModifierDrawer = () => {
  document.getElementById('item-modifier-drawer-overlay').style.display = 'none';
  document.getElementById('item-modifier-drawer').classList.remove('active');
};

const adjustModQty = (amount) => {
  const qtyInput = document.getElementById('mod-item-qty');
  let currentVal = parseInt(qtyInput.value);
  const cartIdx = parseInt(document.getElementById('mod-cart-index').value);
  const itm = state.cart[cartIdx];
  const prod = state.products.find(p => p.id === itm.id);
  
  if (currentVal + amount <= 0) return;
  
  // Validate stock level
  if (currentVal + amount > prod.stock) {
    showToast(`Only ${prod.stock} units are in inventory stock!`, 'danger');
    return;
  }
  
  qtyInput.value = currentVal + amount;
};

const saveItemModifiers = () => {
  const cartIdx = parseInt(document.getElementById('mod-cart-index').value);
  const itm = state.cart[cartIdx];
  if (!itm) return;
  
  const discountVal = Math.min(Math.max(parseInt(document.getElementById('mod-item-discount').value) || 0, 0), 100);
  const qtyVal = parseInt(document.getElementById('mod-item-qty').value);
  
  itm.qty = qtyVal;
  itm.discount = discountVal;
  itm.notes = document.getElementById('mod-item-notes').value.trim();
  
  const rawPrice = itm.qty * itm.price;
  itm.subtotal = Number((rawPrice * (1 - (discountVal / 100))).toFixed(2));
  
  renderCart();
  closeModifierDrawer();
  showToast('Applied item overrides', 'success');
};


// --- Checkout and Processing pipeline ---
let checkoutPaymentType = 'Cash';

const openCheckoutModal = () => {
  checkoutPaymentType = 'Cash';
  
  // Update UI radio indicators
  document.getElementById('pay-cash-label').classList.add('active');
  document.getElementById('pay-card-label').classList.remove('active');
  document.getElementById('pay-wallet-label').classList.remove('active');
  document.getElementById('checkout-cash-container').style.display = 'block';
  
  const total = calculateCartTotalDetails().total;
  document.getElementById('checkout-amount-due').textContent = `${state.settings.currency}${total.toFixed(2)}`;
  
  // Setup quick cash calculator buttons
  const grid = document.getElementById('checkout-quick-cash-grid');
  grid.innerHTML = '';
  
  // Round cash values ($5, $10, $20, $50, $100) greater than total
  const options = [5, 10, 20, 50, 100];
  const activeOptions = options.filter(val => val >= total);
  
  // Always include exact amount
  grid.innerHTML += `<button type="button" class="quick-cash-btn" onclick="applyQuickCash(${total})">Exact Cash</button>`;
  
  activeOptions.forEach(val => {
    grid.innerHTML += `<button type="button" class="quick-cash-btn" onclick="applyQuickCash(${val})">${state.settings.currency}${val}</button>`;
  });
  
  // Auto fill received cash field with exact amount initially
  document.getElementById('checkout-cash-received').value = total.toFixed(2);
  calculateChange();
  
  document.getElementById('checkout-modal').classList.add('active');
};

const togglePaymentType = (type) => {
  checkoutPaymentType = type;
  
  document.getElementById('pay-cash-label').classList.toggle('active', type === 'Cash');
  document.getElementById('pay-card-label').classList.toggle('active', type === 'Card');
  document.getElementById('pay-wallet-label').classList.toggle('active', type === 'Wallet');
  
  document.getElementById('checkout-cash-container').style.display = type === 'Cash' ? 'block' : 'none';
};

const applyQuickCash = (val) => {
  document.getElementById('checkout-cash-received').value = val.toFixed(2);
  calculateChange();
};

const calculateChange = () => {
  const total = calculateCartTotalDetails().total;
  const received = parseFloat(document.getElementById('checkout-cash-received').value) || 0;
  const change = Math.max(received - total, 0);
  
  document.getElementById('checkout-cash-change').textContent = `${state.settings.currency}${change.toFixed(2)}`;
  
  // Disable button if cash received is less than total due when Cash method is selected
  const finalizeBtn = document.getElementById('checkout-finalize-btn');
  if (checkoutPaymentType === 'Cash' && received < total) {
    finalizeBtn.disabled = true;
    finalizeBtn.style.opacity = '0.5';
  } else {
    finalizeBtn.disabled = false;
    finalizeBtn.style.opacity = '1';
  }
};

const calculateCartTotalDetails = () => {
  let subtotal = 0;
  let discounts = 0;
  state.cart.forEach(itm => {
    const rawVal = itm.qty * itm.price;
    subtotal += rawVal;
    discounts += rawVal * (itm.discount / 100);
  });
  const finalSub = subtotal - discounts;
  const tax = finalSub * (state.settings.taxRate / 100);
  const total = finalSub + tax;
  
  return {
    subtotal: Number(subtotal.toFixed(2)),
    discounts: Number(discounts.toFixed(2)),
    tax: Number(tax.toFixed(2)),
    total: Number(total.toFixed(2))
  };
};

const finalizeTransaction = () => {
  const finance = calculateCartTotalDetails();
  const received = checkoutPaymentType === 'Cash' ? parseFloat(document.getElementById('checkout-cash-received').value) : finance.total;
  const change = Math.max(received - finance.total, 0);
  
  const txnId = 'TXN-' + Math.floor(100000 + Math.random() * 900000);
  const now = new Date();
  
  // 1. Deduct Product Stocks in database
  state.cart.forEach(cartItem => {
    const prod = state.products.find(p => p.id === cartItem.id);
    if (prod) {
      prod.stock = Math.max(prod.stock - cartItem.qty, 0);
    }
  });
  
  // 2. Adjust loyalty points if customer is linked
  let customerName = 'Walk-in Customer';
  if (state.selectedCustomer) {
    const customer = state.customers.find(c => c.id === state.selectedCustomer.id);
    if (customer) {
      // Calculate points gained
      const gained = Math.floor(finance.total * state.settings.loyaltyRatio);
      customer.points += gained;
      customer.spent += finance.total;
      customerName = customer.name;
    }
  }
  
  // 3. Save new Transaction record
  const transactionRecord = {
    id: txnId,
    timestamp: now.toISOString(),
    items: state.cart.map(itm => ({
      id: itm.id,
      name: itm.name,
      price: itm.price,
      qty: itm.qty,
      subtotal: itm.subtotal,
      notes: itm.notes
    })),
    subtotal: finance.subtotal,
    discount: finance.discounts,
    tax: finance.tax,
    total: finance.total,
    paymentMethod: checkoutPaymentType,
    customerId: state.selectedCustomer ? state.selectedCustomer.id : null,
    customerName: customerName,
    clerkName: 'John Doe'
  };
  
  state.transactions.push(transactionRecord);
  
  // Sync memory and disk database
  saveStateToStorage();
  
  // 4. Update post checkout receipt preview HTML
  generateReceiptPreviewHTML(transactionRecord, received, change);
  
  // 5. Close payment modal and launch Receipt modal
  closeModal('checkout-modal');
  document.getElementById('receipt-modal').classList.add('active');
  
  showToast(`Order ${txnId} checked out successfully`, 'success');
};

const generateReceiptPreviewHTML = (txn, received, change) => {
  const container = document.getElementById('receipt-modal-preview');
  const printContainer = document.getElementById('receipt-print-area');
  
  const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
  const dStr = new Date(txn.timestamp).toLocaleString('en-US', options);
  
  let itemsHTML = '';
  txn.items.forEach(itm => {
    const note = itm.notes ? `<br/><span style="font-size: 10px; font-style: italic; color: #555;"> * ${itm.notes}</span>` : '';
    itemsHTML += `
      <tr>
        <td style="padding: 4px 0; vertical-align: top;">
          ${itm.name} x${itm.qty}${note}
        </td>
        <td style="text-align: right; padding: 4px 0; vertical-align: top;">
          ${state.settings.currency}${itm.subtotal.toFixed(2)}
        </td>
      </tr>
    `;
  });
  
  const discountRow = txn.discount > 0 
    ? `<tr><td style="padding: 2px 0;">Discount:</td><td style="text-align: right; padding: 2px 0;">-${state.settings.currency}${txn.discount.toFixed(2)}</td></tr>`
    : '';
    
  const receiptBody = `
    <div class="receipt-header">
      <h3 class="receipt-logo-txt">${state.settings.storeName}</h3>
      <div style="font-size: 10px; color: #555;">
        ${state.settings.address}<br/>
        Phone: ${state.settings.phone}
      </div>
    </div>
    
    <div class="receipt-divider"></div>
    
    <div style="display: flex; justify-content: space-between; font-size: 10px; color: #444; margin-bottom: 8px;">
      <span>Receipt: ${txn.id}</span>
      <span>${dStr}</span>
    </div>
    <div style="font-size: 10px; color: #444; margin-bottom: 8px;">
      <span>Cashier: ${txn.clerkName}</span><br/>
      <span>Customer: ${txn.customerName}</span>
    </div>
    
    <div class="receipt-divider"></div>
    
    <table class="receipt-details-table" style="width: 100%;">
      <thead>
        <tr style="border-bottom: 1px dashed #000;">
          <th style="text-align: left; padding-bottom: 4px;">Item Description</th>
          <th style="text-align: right; padding-bottom: 4px;">Total</th>
        </tr>
      </thead>
      <tbody>
        ${itemsHTML}
      </tbody>
    </table>
    
    <div class="receipt-divider"></div>
    
    <table style="width: 100%; font-size: 10px;">
      <tbody>
        <tr>
          <td style="padding: 2px 0;">Subtotal:</td>
          <td style="text-align: right; padding: 2px 0;">${state.settings.currency}${txn.subtotal.toFixed(2)}</td>
        </tr>
        ${discountRow}
        <tr>
          <td style="padding: 2px 0;">Tax (${state.settings.taxRate.toFixed(1)}%):</td>
          <td style="text-align: right; padding: 2px 0;">${state.settings.currency}${txn.tax.toFixed(2)}</td>
        </tr>
        <tr style="font-weight: bold; font-size: 12px; border-top: 1px dashed #000;">
          <td style="padding: 6px 0 2px 0;">GRAND TOTAL:</td>
          <td style="text-align: right; padding: 6px 0 2px 0;">${state.settings.currency}${txn.total.toFixed(2)}</td>
        </tr>
        <tr style="color: #444;">
          <td style="padding: 4px 0 2px 0;">Paid via ${txn.paymentMethod}:</td>
          <td style="text-align: right; padding: 4px 0 2px 0;">${state.settings.currency}${received.toFixed(2)}</td>
        </tr>
        <tr style="color: #444;">
          <td style="padding: 2px 0;">Change Back:</td>
          <td style="text-align: right; padding: 2px 0;">${state.settings.currency}${change.toFixed(2)}</td>
        </tr>
      </tbody>
    </table>
    
    <div class="receipt-divider"></div>
    
    <div class="receipt-footer">
      Thank you for shopping with us!<br/>
      Please visit us again soon.
    </div>
  `;
  
  container.innerHTML = receiptBody;
  printContainer.innerHTML = receiptBody;
};

const printReceipt = () => {
  window.print();
};

const closeReceiptModalAndStartNew = () => {
  closeModal('receipt-modal');
  state.cart = [];
  state.selectedCustomer = null;
  unlinkCustomer(null);
  
  refreshUI();
};


// ==========================================================================
// VIEW CODE: INVENTORY MANAGEMENT
// ==========================================================================
const renderInventoryTable = () => {
  const tbody = document.getElementById('inventory-table-body');
  tbody.innerHTML = '';
  
  const search = document.getElementById('inventory-search').value.toLowerCase().trim();
  const categoryFilter = document.getElementById('inventory-category-filter').value;
  const stockFilter = document.getElementById('inventory-stock-filter').value;
  
  const filtered = state.products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search) || p.sku.toLowerCase().includes(search);
    const matchesCat = categoryFilter === 'all' || p.category === categoryFilter;
    
    let matchesStock = true;
    if (stockFilter === 'in') matchesStock = p.stock > p.minStock;
    else if (stockFilter === 'low') matchesStock = p.stock > 0 && p.stock <= p.minStock;
    else if (stockFilter === 'out') matchesStock = p.stock === 0;
    
    return matchesSearch && matchesCat && matchesStock;
  });
  
  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align: center; color: var(--text-muted); padding: 24px;">No matching items in active catalog.</td></tr>';
    return;
  }
  
  filtered.forEach(p => {
    let statusBadge = '';
    if (p.stock === 0) {
      statusBadge = '<span class="table-badge stock-red">Out of Stock</span>';
    } else if (p.stock <= p.minStock) {
      statusBadge = '<span class="table-badge stock-amber">Low Stock</span>';
    } else {
      statusBadge = '<span class="table-badge stock-green">Healthy</span>';
    }
    
    tbody.innerHTML += `
      <tr>
        <td>
          <div style="display: flex; align-items: center; gap: 12px;">
            <img src="${p.image}" style="width: 36px; height: 36px; border-radius: 6px; object-fit: cover;">
            <span style="font-weight: 600; color: var(--text-primary);">${p.name}</span>
          </div>
        </td>
        <td style="font-family: monospace; color: var(--accent-primary); font-weight: 500;">${p.sku}</td>
        <td>${p.category}</td>
        <td>${state.settings.currency}${p.cost.toFixed(2)}</td>
        <td>${state.settings.currency}${p.price.toFixed(2)}</td>
        <td style="font-weight: 700;">${p.stock} units</td>
        <td>${statusBadge}</td>
        <td style="text-align: right;">
          <button class="btn-icon edit" onclick="openProductModal('${p.id}')" title="Edit Catalog Product"><i data-lucide="edit"></i></button>
          <button class="btn-icon delete" onclick="deleteProduct('${p.id}')" title="Delete Catalog Product"><i data-lucide="trash-2"></i></button>
        </td>
      </tr>
    `;
  });
  
  lucide.createIcons();
};

const openProductModal = (productId = null) => {
  populateProductCategoriesFilter();
  const form = document.getElementById('product-modal-form');
  form.reset();
  
  if (productId) {
    // Edit Product mode
    const p = state.products.find(item => item.id === productId);
    if (!p) return;
    
    document.getElementById('product-modal-title').textContent = 'Edit Catalog Product';
    document.getElementById('product-modal-id').value = p.id;
    document.getElementById('product-modal-name').value = p.name;
    document.getElementById('product-modal-sku').value = p.sku;
    document.getElementById('product-modal-category').value = p.category;
    document.getElementById('product-modal-cost').value = p.cost;
    document.getElementById('product-modal-price').value = p.price;
    document.getElementById('product-modal-stock').value = p.stock;
    document.getElementById('product-modal-min-stock').value = p.minStock;
    document.getElementById('product-modal-image').value = p.image;
  } else {
    // Add Product mode
    document.getElementById('product-modal-title').textContent = 'Add New Catalog Product';
    document.getElementById('product-modal-id').value = '';
    
    // Auto-fill a sample random SKU code
    document.getElementById('product-modal-sku').value = 'SKU-' + Math.floor(100000 + Math.random() * 900000);
  }
  
  document.getElementById('product-modal').classList.add('active');
};

const saveProduct = (e) => {
  e.preventDefault();
  
  const id = document.getElementById('product-modal-id').value;
  const name = document.getElementById('product-modal-name').value.trim();
  const sku = document.getElementById('product-modal-sku').value.trim().toUpperCase();
  const category = document.getElementById('product-modal-category').value;
  const cost = parseFloat(document.getElementById('product-modal-cost').value) || 0;
  const price = parseFloat(document.getElementById('product-modal-price').value) || 0;
  const stock = parseInt(document.getElementById('product-modal-stock').value) || 0;
  const minStock = parseInt(document.getElementById('product-modal-min-stock').value) || 0;
  let image = document.getElementById('product-modal-image').value.trim();
  
  // Set default visual placeholder if image URL is missing
  if (!image) {
    image = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60';
  }
  
  if (id) {
    // Edit existing product
    const idx = state.products.findIndex(p => p.id === id);
    if (idx > -1) {
      state.products[idx] = { ...state.products[idx], name, sku, category, cost, price, stock, minStock, image };
      showToast(`Updated product ${name}`, 'success');
    }
  } else {
    // Save new product record
    const newId = 'p' + (state.products.length + 1) + Math.floor(Math.random() * 100);
    state.products.push({ id: newId, name, sku, category, cost, price, stock, minStock, image });
    showToast(`Added new product ${name}`, 'success');
  }
  
  saveStateToStorage();
  closeModal('product-modal');
  refreshUI();
};

const deleteProduct = (productId) => {
  const p = state.products.find(item => item.id === productId);
  if (!p) return;
  
  if (confirm(`Are you absolutely sure you want to delete ${p.name} from the catalog database?`)) {
    state.products = state.products.filter(item => item.id !== productId);
    saveStateToStorage();
    refreshUI();
    showToast(`Product ${p.name} deleted`, 'success');
  }
};


// ==========================================================================
// VIEW CODE: CUSTOMER DIRECTORY
// ==========================================================================
const renderCustomersTable = () => {
  const tbody = document.getElementById('customers-table-body');
  tbody.innerHTML = '';
  
  const search = document.getElementById('customers-search').value.toLowerCase().trim();
  
  const filtered = state.customers.filter(c => 
    c.name.toLowerCase().includes(search) || 
    c.phone.includes(search) || 
    c.email.toLowerCase().includes(search)
  );
  
  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align: center; color: var(--text-muted); padding: 24px;">No customer profiles match.</td></tr>';
    return;
  }
  
  filtered.forEach(c => {
    tbody.innerHTML += `
      <tr>
        <td style="font-family: monospace; font-weight: bold; color: var(--accent-primary)">${c.id}</td>
        <td>
          <div style="display: flex; align-items: center; gap: 10px;">
            <div class="selected-customer-avatar">${c.name.charAt(0)}</div>
            <span style="font-weight: 600;">${c.name}</span>
          </div>
        </td>
        <td>${c.phone}</td>
        <td>${c.email || 'No email provided'}</td>
        <td style="font-weight: 700; color: var(--accent-warning);"><i data-lucide="award" style="width: 14px; height: 14px; display: inline-block; vertical-align: middle;"></i> ${c.points}</td>
        <td style="font-weight: 700;">${state.settings.currency}${c.spent.toFixed(2)}</td>
        <td>${c.joined}</td>
        <td style="text-align: right;">
          <button class="btn-icon delete" onclick="deleteCustomer('${c.id}')" title="Delete Profile"><i data-lucide="trash-2"></i></button>
        </td>
      </tr>
    `;
  });
  
  lucide.createIcons();
};

const openCustomerAddModal = () => {
  document.getElementById('customer-add-form').reset();
  document.getElementById('customer-add-modal').classList.add('active');
};

const saveCustomer = (e) => {
  e.preventDefault();
  
  const name = document.getElementById('cust-modal-name').value.trim();
  const phone = document.getElementById('cust-modal-phone').value.trim();
  const email = document.getElementById('cust-modal-email').value.trim();
  const points = parseInt(document.getElementById('cust-modal-points').value) || 0;
  
  const newId = 'c' + (state.customers.length + 1);
  const today = new Date().toISOString().split('T')[0];
  
  const newCust = { id: newId, name, phone, email, points, spent: 0, joined: today };
  state.customers.push(newCust);
  
  saveStateToStorage();
  closeModal('customer-add-modal');
  refreshUI();
  showToast(`Customer ${name} registered successfully`, 'success');
  
  // Proactively auto link to active cart if we are in Register Screen
  if (state.activeView === 'register') {
    assignCustomer(newId);
  }
};

const deleteCustomer = (id) => {
  const c = state.customers.find(item => item.id === id);
  if (!c) return;
  
  if (confirm(`Delete the loyalty profile for customer ${c.name}? This resets loyalty stats.`)) {
    state.customers = state.customers.filter(item => item.id !== id);
    
    // Unlink if currently selected
    if (state.selectedCustomer && state.selectedCustomer.id === id) {
      unlinkCustomer(null);
    }
    
    saveStateToStorage();
    refreshUI();
    showToast(`Profile for ${c.name} deleted`, 'success');
  }
};


// ==========================================================================
// VIEW CODE: SETTINGS PANEL & BACKUPS
// ==========================================================================
const switchSettingsPanel = (panelName) => {
  // Toggle subpanels in Settings Screen
  document.querySelectorAll('.settings-subpanel').forEach(el => el.style.display = 'none');
  document.querySelectorAll('.settings-nav-item').forEach(el => el.classList.remove('active'));
  
  document.getElementById(`setpanel-${panelName}`).style.display = 'block';
  document.getElementById(`setnav-${panelName}`).classList.add('active');
  
  state.activeSettingsPanel = panelName;
};

const saveStoreSettings = (e) => {
  e.preventDefault();
  
  state.settings.storeName = document.getElementById('settings-store-name').value.trim();
  state.settings.currency = document.getElementById('settings-currency').value.trim();
  state.settings.phone = document.getElementById('settings-store-phone').value.trim();
  state.settings.email = document.getElementById('settings-store-email').value.trim();
  state.settings.address = document.getElementById('settings-store-address').value.trim();
  
  saveStateToStorage();
  showToast('Store profile settings saved successfully', 'success');
  
  // Refresh brand title in sidebar
  document.querySelector('.brand-name').textContent = state.settings.storeName;
};

const saveCheckoutSettings = (e) => {
  e.preventDefault();
  
  state.settings.taxRate = parseFloat(document.getElementById('settings-tax-rate').value) || 0;
  state.settings.loyaltyRatio = parseFloat(document.getElementById('settings-loyalty-ratio').value) || 0;
  state.settings.defaultDiscount = parseInt(document.getElementById('settings-default-discount').value) || 0;
  
  saveStateToStorage();
  showToast('Checkout parameters updated', 'success');
};

// System backups Operations (JSON dynamic downloads)
const exportSystemData = () => {
  const backup = {
    products: state.products,
    customers: state.customers,
    transactions: state.transactions,
    settings: state.settings
  };
  
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backup, null, 2));
  const dlAnchor = document.createElement('a');
  dlAnchor.setAttribute("href", dataStr);
  dlAnchor.setAttribute("download", `apex_pos_backup_${new Date().toISOString().split('T')[0]}.json`);
  document.body.appendChild(dlAnchor);
  dlAnchor.click();
  dlAnchor.remove();
  
  showToast('Database exported as JSON file successfully', 'success');
};

const importSystemData = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const data = JSON.parse(event.target.result);
      
      // Confirm structures are valid
      if (data.products && data.customers && data.transactions && data.settings) {
        state.products = data.products;
        state.customers = data.customers;
        state.transactions = data.transactions;
        state.settings = data.settings;
        
        saveStateToStorage();
        initApp();
        showToast('Database JSON backup restored successfully!', 'success');
      } else {
        showToast('Restore Failed! JSON structure is invalid.', 'danger');
      }
    } catch (err) {
      showToast('Error parsing file! Please upload a valid JSON backup.', 'danger');
    }
  };
  reader.readAsText(file);
};

const confirmResetSystem = () => {
  if (confirm('CAUTION: This actions will delete ALL recorded transactions, customized products, customers, settings, and load factory cafe templates. Do you wish to continue?')) {
    localStorage.clear();
    location.reload();
  }
};


// --- Modal Global Controllers ---
window.closeModal = (modalId) => {
  document.getElementById(modalId).classList.remove('active');
};

// --- Boot Application ---
window.onload = initApp;
