// ===================================
// CYBERTECH - Reusable Components
// ===================================

// Product Card Component
function createProductCard(product) {
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const isInWishlist = Wishlist.has(product.id);


  return `
    <div class="card product-card animate-on-scroll">
      ${product.badge ? `
        <div class="product-badge badge-${product.badge}">
          ${product.badge}
        </div>
      ` : ''}
      
      <div class="product-image-container">
        <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
        <div class="product-overlay">
          <button class="quick-action" onclick="Wishlist.toggle('${product.id}')" data-wishlist-id="${product.id}" title="${isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}">
            <svg viewBox="0 0 24 24" fill="${isInWishlist ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
          <button class="quick-action" onclick="viewProductQuick('${product.id}')" title="Quick view">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
          </button>
        </div>
      </div>
      
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <h3 class="product-title">
          <a href="product-detail.html?id=${product.id}" style="color: inherit; text-decoration: none;">
            ${product.name}
          </a>
        </h3>
        
        <div class="product-specs">
          ${product.tags.slice(0, 3).map(tag => `
            <span class="spec-tag">${tag}</span>
          `).join('')}
        </div>
        
        <div class="product-rating">
          <div class="stars">${generateStars(product.rating)}</div>
          <span class="rating-count">(${product.reviews})</span>
        </div>
        
        <div class="product-price-section">
          <div class="product-price">
            <span class="price-current">${formatPrice(product.price)}</span>
          </div>
          <button class="btn-add-simple" onclick="handleAddToCartClick(this, '${product.id}')" title="Add to cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width: 18px; height: 18px;">
              <path d="M12 5v14M5 12h14"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `;
}

// Header Component
function createHeader(activePage = '') {
  return `
    <header class="header">
      <div class="container">
        <div class="header-content">
          <a href="index.html" class="logo">CYBERTECH</a>
          
          <nav class="nav">
            <ul class="nav-links">
              <li><a href="index.html" class="nav-link ${activePage === 'home' ? 'active' : ''}">Home</a></li>
              <li><a href="shop.html" class="nav-link ${activePage === 'shop' ? 'active' : ''}">Shop</a></li>
              <li><a href="categories.html" class="nav-link ${activePage === 'categories' ? 'active' : ''}">Categories</a></li>
              <li><a href="about.html" class="nav-link ${activePage === 'about' ? 'active' : ''}">About</a></li>
              <li><a href="contact.html" class="nav-link ${activePage === 'contact' ? 'active' : ''}">Contact</a></li>
            </ul>
          </nav>
          
          <div class="search-container">
            <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
            <input type="text" class="search-input" placeholder="Search products...">
          </div>
          
          <div class="header-actions">
            <button class="theme-toggle icon-btn" onclick="toggleTheme()" title="Toggle theme">
              <svg class="icon sun-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
              <svg class="icon moon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="display: none;">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            </button>
            <a href="wishlist.html" class="icon-btn" title="Wishlist">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              <span class="badge wishlist-badge" style="display: none;">0</span>
            </a>
            <a href="cart.html" class="icon-btn" title="Cart">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <span class="badge cart-badge" style="display: none;">0</span>
            </a>
          </div>
          
          <div class="menu-toggle">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </header>
  `;
}

// Footer Component
function createFooter() {
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-section">
            <h4 class="logo">CYBERTECH</h4>
            <p style="color: var(--text-secondary); margin-bottom: 1rem;">
              Premium gaming hardware and PC components for enthusiasts and professionals.
            </p>
            <div class="social-links">
              <a href="#" class="social-link" title="Twitter">🐦</a>
              <a href="#" class="social-link" title="Discord">💬</a>
              <a href="#" class="social-link" title="YouTube">📺</a>
              <a href="#" class="social-link" title="Instagram">📷</a>
            </div>
          </div>
          
          <div class="footer-section">
            <h4>Shop</h4>
            <ul class="footer-links">
              <li><a href="shop.html?category=Graphics Cards" class="footer-link">Graphics Cards</a></li>
              <li><a href="shop.html?category=Processors" class="footer-link">Processors</a></li>
              <li><a href="shop.html?category=Monitors" class="footer-link">Monitors</a></li>
              <li><a href="shop.html" class="footer-link">All Products</a></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h4>Support</h4>
            <ul class="footer-links">
              <li><a href="contact.html" class="footer-link">Contact Us</a></li>
              <li><a href="#" class="footer-link">Shipping Info</a></li>
              <li><a href="#" class="footer-link">Returns</a></li>
              <li><a href="#" class="footer-link">FAQ</a></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h4>Company</h4>
            <ul class="footer-links">
              <li><a href="about.html" class="footer-link">About Us</a></li>
              <li><a href="blog.html" class="footer-link">Tech Blog</a></li>
              <li><a href="#" class="footer-link">Careers</a></li>
              <li><a href="#" class="footer-link">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p>&copy; 2024 CYBERTECH. All rights reserved. Demo project for portfolio showcase.</p>
        </div>
      </div>
    </footer>
  `;
}

// Hero Banner Component
function createHeroBanner() {
  return `
    <section class="hero" style="
      min-height: calc(100vh - var(--header-height));
      display: flex;
      align-items: center;
      position: relative;
      overflow: hidden;
      background: linear-gradient(135deg, rgba(0, 240, 255, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%);
    ">
      <div class="container" style="position: relative; z-index: 2;">
        <div style="max-width: 700px;">
          <h1 class="fade-in" style="
            font-size: clamp(2.5rem, 6vw, 5rem);
            margin-bottom: 1.5rem;
            background: var(--gradient-primary);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          ">
            Next-Gen Gaming Hardware
          </h1>
          <p class="fade-in" style="
            font-size: 1.25rem;
            color: var(--text-secondary);
            margin-bottom: 2rem;
            line-height: 1.8;
          ">
            Experience ultimate performance with cutting-edge PC components. 
            Build your dream rig with premium graphics cards, processors, and gaming gear.
          </p>
          <div class="flex gap-md fade-in" style="flex-wrap: wrap;">
            <a href="shop.html" class="btn btn-primary btn-lg">
              Explore Products →
            </a>
            <a href="#featured-builds" class="btn btn-secondary btn-lg">
              View Builds
            </a>
          </div>
          
          <!-- Stats -->
          <div class="grid grid-3 fade-in" style="margin-top: 3rem; gap: 2rem;">
            <div>
              <div style="
                font-size: 2.5rem;
                font-weight: 800;
                background: var(--gradient-primary);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
                margin-bottom: 0.5rem;
              ">500+</div>
              <div style="color: var(--text-secondary); font-family: var(--font-mono); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.1em;">Products</div>
            </div>
            <div>
              <div style="
                font-size: 2.5rem;
                font-weight: 800;
                background: var(--gradient-primary);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
                margin-bottom: 0.5rem;
              ">50k+</div>
              <div style="color: var(--text-secondary); font-family: var(--font-mono); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.1em;">Happy Gamers</div>
            </div>
            <div>
              <div style="
                font-size: 2.5rem;
                font-weight: 800;
                background: var(--gradient-primary);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
                margin-bottom: 0.5rem;
              ">24/7</div>
              <div style="color: var(--text-secondary); font-family: var(--font-mono); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.1em;">Support</div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Animated Background Elements -->
      <div style="
        position: absolute;
        top: 10%;
        right: 10%;
        width: 400px;
        height: 400px;
        background: radial-gradient(circle, rgba(0, 240, 255, 0.2) 0%, transparent 70%);
        border-radius: 50%;
        filter: blur(60px);
        animation: float 8s ease-in-out infinite;
      "></div>
      <div style="
        position: absolute;
        bottom: 20%;
        left: 15%;
        width: 300px;
        height: 300px;
        background: radial-gradient(circle, rgba(168, 85, 247, 0.2) 0%, transparent 70%);
        border-radius: 50%;
        filter: blur(60px);
        animation: float 6s ease-in-out infinite reverse;
      "></div>
      
      <style>
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
      </style>
    </section>
  `;
}

// Category Card Component
function createCategoryCard(category) {
  return `
    <a href="shop.html?category=${encodeURIComponent(category.name)}" class="card card-glass animate-on-scroll" style="
      text-align: center;
      padding: 2rem;
      cursor: pointer;
      text-decoration: none;
      display: block;
    ">
      <div class="category-icon" style="
        width: 64px; 
        height: 64px; 
        margin: 0 auto 1.5rem; 
        display: flex; 
        align-items: center; 
        justify-content: center;
        color: var(--neon-cyan);
        background: rgba(0, 240, 255, 0.1);
        border-radius: 50%;
        padding: 14px;
        transition: all 0.3s ease;
      ">${category.icon}</div>
      <h3 style="color: var(--text-primary); margin-bottom: 0.5rem;">${category.name}</h3>
      <p style="color: var(--text-muted); margin-bottom: 0;">${category.count} Products</p>
    </a>
  `;
}

// Featured Build Card Component
function createFeaturedBuildCard(build) {
  return `
    <div class="card animate-on-scroll" style="overflow: hidden;">
      <div style="
        width: 100%;
        height: 200px;
        background: url('${build.image}') center/cover;
        border-radius: 12px;
        margin-bottom: 1rem;
        position: relative;
      ">
        <div style="
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: var(--gradient-secondary);
          padding: 0.5rem 1rem;
          border-radius: 8px;
          font-size: 0.875rem;
          font-weight: 700;
        ">${build.badge}</div>
      </div>
      <h3 style="margin-bottom: 0.5rem;">${build.name}</h3>
      <p style="color: var(--text-secondary); margin-bottom: 1rem; font-size: 0.95rem;">
        ${build.description}
      </p>
      <div style="
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 1rem;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
      ">
        <div style="
          font-size: 1.75rem;
          font-weight: 800;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        ">${formatPrice(build.price)}</div>
        <div style="display: flex; gap: 0.5rem;">
          <button class="btn-add-simple" onclick="addBuildToCart(this, '${build.id}')" title="Add all to cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width: 20px; height: 20px;">
              <path d="M12 5v14M5 12h14"></path>
            </svg>
          </button>
          <a href="shop.html?build=${build.id}" class="btn btn-secondary">
            View
          </a>
        </div>
      </div>
    </div>
  `;
}

// Blog Post Card Component
function createBlogCard(post) {
  return `
    <div class="card animate-on-scroll">
      <div style="
        width: 100%;
        height: 200px;
        background: url('${post.image}') center/cover;
        border-radius: 12px;
        margin-bottom: 1rem;
      "></div>
      <div style="
        display: flex;
        gap: 1rem;
        margin-bottom: 0.75rem;
        font-size: 0.875rem;
        color: var(--text-muted);
      ">
        <span>${post.date}</span>
        <span>•</span>
        <span>${post.readTime}</span>
        <span>•</span>
        <span style="color: var(--neon-cyan);">${post.category}</span>
      </div>
      <h3 style="margin-bottom: 0.75rem;">
        <a href="blog-post.html?id=${post.id}" style="color: inherit; text-decoration: none;">
          ${post.title}
        </a>
      </h3>
      <p style="color: var(--text-secondary); margin-bottom: 1rem;">
        ${post.excerpt}
      </p>
      <a href="blog-post.html?id=${post.id}" class="btn btn-outline btn-sm">
        Read More →
      </a>
    </div>
  `;
}

// Filter Sidebar Component
function createFilterSidebar() {
  return `
    <div class="filters-sidebar" style="position: sticky; top: calc(var(--header-height) + 2rem);">
      <div class="card">
        <h3 style="margin-bottom: 1.5rem;">Filters</h3>
        
        <!-- Category Filter -->
        <div class="filter-group" style="margin-bottom: 1.5rem;">
          <h4 style="font-size: 1rem; margin-bottom: 1rem; color: var(--text-secondary);">Category</h4>
          <select id="filter-category" class="input select">
            <option value="all">All Categories</option>
            ${CATEGORIES.map(cat => `
              <option value="${cat.name}">${cat.name}</option>
            `).join('')}
          </select>
        </div>
        
        <!-- Brand Filter -->
        <div class="filter-group" style="margin-bottom: 1.5rem;">
          <h4 style="font-size: 1rem; margin-bottom: 1rem; color: var(--text-secondary);">Brands</h4>
          <div style="max-height: 200px; overflow-y: auto;">
            ${BRANDS.map(brand => `
              <div class="checkbox-group">
                <input type="checkbox" id="brand-${brand}" class="checkbox filter-brand" value="${brand}">
                <label for="brand-${brand}" style="color: var(--text-primary); cursor: pointer;">${brand}</label>
              </div>
            `).join('')}
          </div>
        </div>
        
        <!-- Price Range -->
        <div class="filter-group" style="margin-bottom: 1.5rem;">
          <h4 style="font-size: 1rem; margin-bottom: 1rem; color: var(--text-secondary);">Price Range</h4>
          <div class="flex-between" style="margin-bottom: 0.5rem; font-size: 0.875rem; color: var(--text-muted);">
            <span>$0</span>
            <span>$2500+</span>
          </div>
          <input type="range" id="filter-price" min="0" max="2500" step="50" value="2500" class="input" style="width: 100%;">
          <div style="text-align: center; margin-top: 0.5rem; color: var(--text-accent);">
            Up to $<span id="price-value">2500</span>
          </div>
        </div>
        
        <!-- Performance -->
        <div class="filter-group" style="margin-bottom: 1.5rem;">
          <h4 style="font-size: 1rem; margin-bottom: 1rem; color: var(--text-secondary);">Performance</h4>
          ${PERFORMANCE_TIERS.map(tier => `
            <div class="checkbox-group">
              <input type="checkbox" id="perf-${tier.id}" class="checkbox filter-performance" value="${tier.id}">
              <label for="perf-${tier.id}" style="color: var(--text-primary); cursor: pointer;">
                ${tier.name}
              </label>
            </div>
          `).join('')}
        </div>
        
        <!-- Rating -->
        <div class="filter-group" style="margin-bottom: 1.5rem;">
          <h4 style="font-size: 1rem; margin-bottom: 1rem; color: var(--text-secondary);">Min. Rating</h4>
          <select id="filter-rating" class="input select">
            <option value="0">All Ratings</option>
            <option value="4.5">4.5★ & up</option>
            <option value="4.0">4.0★ & up</option>
            <option value="3.5">3.5★ & up</option>
          </select>
        </div>
        
        <!-- In Stock -->
        <div class="filter-group" style="margin-bottom: 1.5rem;">
          <div class="checkbox-group">
            <input type="checkbox" id="filter-instock" class="checkbox">
            <label for="filter-instock" style="color: var(--text-primary); cursor: pointer;">
              In Stock Only
            </label>
          </div>
        </div>
        
        <button class="btn btn-primary" style="width: 100%;" onclick="applyFilters()">
          Apply Filters
        </button>
        <button class="btn btn-secondary" style="width: 100%; margin-top: 0.5rem;" onclick="clearFilters()">
          Clear All
        </button>
      </div>
    </div>
  `;
}

// Quick view modal (simplified)
function viewProductQuick(productId) {
  const product = getProduct(productId);
  if (!product) return;

  const modal = document.createElement('div');
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.9);
    backdrop-filter: blur(10px);
    z-index: 10000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    animation: fadeIn 0.3s ease;
  `;

  modal.innerHTML = `
    <div class="card" style="max-width: 500px; width: 100%; max-height: 90vh; overflow-y: auto;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
        <h2>${product.name}</h2>
        <button onclick="this.closest('.card').parentElement.remove()" style="
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: var(--text-primary);
        ">✕</button>
      </div>
      
      <div style="
        width: 100%;
        height: 300px;
        background: var(--bg-secondary);
        border-radius: 12px;
        margin-bottom: 1.5rem;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        overflow: hidden;
      ">
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="1" opacity="0.3">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <circle cx="8.5" cy="8.5" r="1.5"></circle>
          <polyline points="21 15 16 10 5 21"></polyline>
        </svg>
        <div style="
          position: absolute;
          width: 100%;
          height: 100%;
          background: linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.03) 50%, transparent 60%);
          animation: shimmer 2s infinite linear;
        "></div>
      </div>
      
      <div style="margin-bottom: 1rem;">
        <span style="color: var(--text-accent); font-weight: 600;">${product.category}</span>
      </div>
      
      <div class="product-rating" style="margin-bottom: 1rem;">
        <div class="stars">${generateStars(product.rating)}</div>
        <span class="rating-count">(${product.reviews} reviews)</span>
      </div>
      
      <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">
        ${product.description}
      </p>
      
      <div style="
        font-size: 2rem;
        font-weight: 800;
        background: var(--gradient-primary);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        margin-bottom: 1.5rem;
      ">${formatPrice(product.price)}</div>
      
      <div class="flex gap-sm">
        <button class="btn btn-primary" style="flex: 1;" onclick="handleAddToCartClick(this, '${product.id}'); setTimeout(() => this.closest('.card').parentElement.remove(), 1000);">
          Add to Cart
        </button>
        <a href="product-detail.html?id=${product.id}" class="btn btn-secondary">View Details</a>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.remove();
  });
}
