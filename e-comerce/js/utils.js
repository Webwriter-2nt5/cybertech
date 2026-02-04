// ===================================
// CYBERTECH - Utility Functions
// ===================================

// Format currency
function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(price);
}

// Generate star rating HTML
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    let html = '';
    for (let i = 0; i < fullStars; i++) {
        html += '<span>★</span>';
    }
    if (hasHalfStar) {
        html += '<span>★</span>';
    }
    for (let i = 0; i < emptyStars; i++) {
        html += '<span style="opacity: 0.3">★</span>';
    }
    return html;
}

// Local Storage helpers
const Storage = {
    get(key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (e) {
            console.error('Error reading from localStorage:', e);
            return null;
        }
    },

    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error('Error writing to localStorage:', e);
        }
    },

    remove(key) {
        localStorage.removeItem(key);
    }
};

// Cart management
const Cart = {
    items: [],

    init() {
        this.items = Storage.get('cart') || [];
        this.updateUI();
    },

    add(productId, quantity = 1) {
        const existingItem = this.items.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({ id: productId, quantity });
        }

        this.save();
        this.updateUI();
        this.showNotification('Added to cart!');
    },

    remove(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.save();
        this.updateUI();
    },

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = quantity;
            if (item.quantity <= 0) {
                this.remove(productId);
            } else {
                this.save();
                this.updateUI();
            }
        }
    },

    clear() {
        this.items = [];
        this.save();
        this.updateUI();
    },

    getTotal() {
        return this.items.reduce((total, item) => {
            const product = PRODUCTS.find(p => p.id === item.id);
            return total + (product ? product.price * item.quantity : 0);
        }, 0);
    },

    getCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    },

    save() {
        Storage.set('cart', this.items);
    },

    updateUI() {
        const badge = document.querySelector('.cart-badge');
        const count = this.getCount();
        if (badge) {
            badge.textContent = count;
            badge.style.display = count > 0 ? 'flex' : 'none';
        }
    },

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.textContent = message;
        notification.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      background: linear-gradient(135deg, #00f0ff, #a855f7);
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 12px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.6);
      z-index: 10000;
      animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s;
      font-weight: 600;
    `;
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
    }
};

// Global helper for Add to Cart button feedback
function handleAddToCartClick(btn, productId, quantity = 1, callback = null) {
    if (btn.disabled) return;

    const originalContent = btn.innerHTML;
    const isSimple = btn.classList.contains('btn-add-simple');

    Cart.add(productId, quantity);

    btn.classList.add('btn-added');
    btn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="width: ${isSimple ? '18px' : '20px'}; height: ${isSimple ? '18px' : '20px'}; ${isSimple ? '' : 'margin-right: 8px;'}">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        ${isSimple ? '' : 'Added!'}
    `;

    btn.disabled = true;

    setTimeout(() => {
        btn.innerHTML = originalContent;
        btn.classList.remove('btn-added');
        btn.disabled = false;
        if (callback && typeof callback === 'function') {
            callback();
        }
    }, 2000);
}

// Add entire build to cart
function addBuildToCart(btn, buildId) {
    if (btn.disabled) return;
    const build = FEATURED_BUILDS.find(b => b.id === buildId);
    if (!build) return;

    build.products.forEach(productId => Cart.add(productId, 1));

    const originalContent = btn.innerHTML;
    btn.classList.add('btn-added');
    btn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="width: 20px; height: 20px;">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
    `;
    btn.disabled = true;

    setTimeout(() => {
        btn.innerHTML = originalContent;
        btn.classList.remove('btn-added');
        btn.disabled = false;
    }, 2000);
}

// Wishlist management
const Wishlist = {
    items: [],

    init() {
        this.items = Storage.get('wishlist') || [];
        this.updateUI();
    },

    toggle(productId) {
        const index = this.items.indexOf(productId);

        if (index > -1) {
            this.items.splice(index, 1);
            this.showNotification('Removed from wishlist');
        } else {
            this.items.push(productId);
            this.showNotification('Added to wishlist!');
        }

        this.save();
        this.updateUI();
    },

    has(productId) {
        return this.items.includes(productId);
    },

    save() {
        Storage.set('wishlist', this.items);
    },

    updateUI() {
        const badge = document.querySelector('.wishlist-badge');
        const count = this.items.length;
        if (badge) {
            badge.textContent = count;
            badge.style.display = count > 0 ? 'flex' : 'none';
        }

        // Update heart icons (SVG)
        document.querySelectorAll('[data-wishlist-id]').forEach(btn => {
            const productId = btn.dataset.wishlistId;
            const isInWishlist = this.has(productId);
            const heartSvg = btn.querySelector('svg');

            if (heartSvg) {
                heartSvg.setAttribute('fill', isInWishlist ? 'currentColor' : 'none');
            }

            btn.setAttribute('title', isInWishlist ? 'Remove from wishlist' : 'Add to wishlist');
        });
    },

    showNotification(message) {
        Cart.showNotification(message);
    }
};

// Compare products
const Compare = {
    items: [],
    maxItems: 4,

    init() {
        this.items = Storage.get('compare') || [];
        this.updateUI();
    },

    toggle(productId) {
        const index = this.items.indexOf(productId);

        if (index > -1) {
            this.items.splice(index, 1);
            this.showNotification('Removed from comparison');
        } else {
            if (this.items.length >= this.maxItems) {
                this.showNotification(`Maximum ${this.maxItems} products can be compared`);
                return;
            }
            this.items.push(productId);
            this.showNotification('Added to comparison!');
        }

        this.save();
        this.updateUI();
    },

    has(productId) {
        return this.items.includes(productId);
    },

    clear() {
        this.items = [];
        this.save();
        this.updateUI();
    },

    save() {
        Storage.set('compare', this.items);
    },

    updateUI() {
        const badge = document.querySelector('.compare-badge');
        const count = this.items.length;
        if (badge) {
            badge.textContent = count;
            badge.style.display = count > 0 ? 'flex' : 'none';
        }
    },

    showNotification(message) {
        Cart.showNotification(message);
    }
};

// Search functionality
function searchProducts(query) {
    const lowerQuery = query.toLowerCase();
    return PRODUCTS.filter(product =>
        product.name.toLowerCase().includes(lowerQuery) ||
        product.category.toLowerCase().includes(lowerQuery) ||
        product.brand.toLowerCase().includes(lowerQuery) ||
        product.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    );
}

// Filter products
function filterProducts(filters = {}) {
    let results = [...PRODUCTS];

    // Category filter
    if (filters.category && filters.category !== 'all') {
        results = results.filter(p => p.category === filters.category);
    }

    // Brand filter
    if (filters.brands && filters.brands.length > 0) {
        results = results.filter(p => filters.brands.includes(p.brand));
    }

    // Price range filter
    if (filters.minPrice !== undefined) {
        results = results.filter(p => p.price >= filters.minPrice);
    }
    if (filters.maxPrice !== undefined) {
        results = results.filter(p => p.price <= filters.maxPrice);
    }

    // Performance tier filter
    if (filters.performance && filters.performance.length > 0) {
        results = results.filter(p => filters.performance.includes(p.performance));
    }

    // In stock filter
    if (filters.inStockOnly) {
        results = results.filter(p => p.inStock);
    }

    // Rating filter
    if (filters.minRating) {
        results = results.filter(p => p.rating >= filters.minRating);
    }

    // Sort
    if (filters.sortBy) {
        switch (filters.sortBy) {
            case 'price-low':
                results.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                results.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                results.sort((a, b) => b.rating - a.rating);
                break;
            case 'reviews':
                results.sort((a, b) => b.reviews - a.reviews);
                break;
            case 'name':
                results.sort((a, b) => a.name.localeCompare(b.name));
                break;
            default:
                // Featured first
                results.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        }
    }

    return results;
}

// Get product by ID
function getProduct(productId) {
    return PRODUCTS.find(p => p.id === productId);
}

// Get products by category
function getProductsByCategory(category) {
    return PRODUCTS.filter(p => p.category === category);
}

// Smooth scroll
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Theme toggle functionality
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    html.setAttribute('data-theme', newTheme);
    Storage.set('theme', newTheme);

    // Update theme toggle icon
    updateThemeIcon(newTheme);

    // Show notification
    Cart.showNotification(`Switched to ${newTheme} mode`);
}

function updateThemeIcon(theme) {
    const sunIcon = document.querySelector('.theme-toggle .sun-icon');
    const moonIcon = document.querySelector('.theme-toggle .moon-icon');

    if (sunIcon && moonIcon) {
        if (theme === 'light') {
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        } else {
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
        }
    }
}

function initTheme() {
    const savedTheme = Storage.get('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);

    // Wait a moment before updating icon to ensure DOM is ready
    setTimeout(() => updateThemeIcon(savedTheme), 100);
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Loading skeleton
function showLoadingSkeleton(container, count = 8) {
    const skeletons = Array(count).fill(0).map(() => `
    <div class="card skeleton-card"></div>
  `).join('');
    container.innerHTML = skeletons;
}

// Animate on scroll
function initScrollAnimations() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

// Initialize header scroll effect
function initHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Mobile menu toggle
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }
}

// Initialize search
function initSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchResults = document.createElement('div');
    searchResults.className = 'search-results';
    searchResults.style.cssText = `
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: rgba(26, 26, 36, 0.98);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    margin-top: 8px;
    max-height: 400px;
    overflow-y: auto;
    display: none;
    z-index: 1000;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.6);
  `;

    if (searchInput) {
        searchInput.parentElement.style.position = 'relative';
        searchInput.parentElement.appendChild(searchResults);

        const handleSearch = debounce((query) => {
            if (query.length < 2) {
                searchResults.style.display = 'none';
                return;
            }

            const results = searchProducts(query);

            if (results.length === 0) {
                searchResults.innerHTML = '<div style="padding: 1rem; text-align: center; color: var(--text-muted)">No products found</div>';
                searchResults.style.display = 'block';
                return;
            }

            searchResults.innerHTML = results.slice(0, 5).map(product => `
        <div style="
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          transition: all 0.2s ease;
        " onmouseover="this.style.background='rgba(255,255,255,0.05)'" onmouseout="this.style.background='transparent'">
          <a href="product-detail.html?id=${product.id}" style="
            display: flex;
            align-items: center;
            gap: 1rem;
            flex: 1;
            text-decoration: none;
            color: inherit;
          ">
            <div style="
              width: 50px;
              height: 50px;
              background: url('${product.image}') center/cover;
              border-radius: 8px;
              flex-shrink: 0;
              background-color: var(--bg-secondary);
            "></div>
            <div style="flex: 1;">
              <div style="
                font-weight: 600;
                color: var(--text-primary);
                margin-bottom: 2px;
              ">${product.name}</div>
              <div style="
                font-size: 0.875rem;
                color: var(--text-muted);
              ">${product.category} • ${formatPrice(product.price)}</div>
            </div>
          </a>
          <button class="btn-add-simple" onclick="handleAddToCartClick(this, '${product.id}')" style="width: 32px; height: 32px;" title="Add to cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width: 14px; height: 14px;">
              <path d="M12 5v14M5 12h14"></path>
            </svg>
          </button>
        </div>
      `).join('');

            searchResults.style.display = 'block';
        }, 300);

        searchInput.addEventListener('input', (e) => handleSearch(e.target.value));

        // Close search results when clicking outside
        document.addEventListener('click', (e) => {
            if (!searchInput.parentElement.contains(e.target)) {
                searchResults.style.display = 'none';
            }
        });
    }
}

// Page transition effect
function initPageTransitions() {
    document.body.style.opacity = '0';
    window.addEventListener('load', () => {
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    });
}

// Initialize all utilities
function initApp() {
    initTheme();
    Cart.init();
    Wishlist.init();
    Compare.init();
    initHeaderScroll();
    initMobileMenu();
    initSearch();
    initScrollAnimations();
    initPageTransitions();
}

// Run on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
