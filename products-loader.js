/**
 * Products Loader for User Pages
 * Loads products dynamically from database API
 */

(function() {
  'use strict';
  
  // Configuration
  const API_URL = 'api/products.php';
  
  /**
   * Format price to Indonesian Rupiah
   */
  function formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  }
  
  /**
   * Create product card HTML
   */
  function createProductCard(product) {
    const currentPrice = formatPrice(product.price);
    const originalPrice = product.original_price ? formatPrice(product.original_price) : null;
    
    const priceHTML = originalPrice ? `
      <div class="product-price">
        <span class="current-price">${currentPrice}</span>
        <span class="original-price">${originalPrice}</span>
      </div>
    ` : `
      <div class="product-price">
        <span class="current-price">${currentPrice}</span>
      </div>
    `;
    
    return `
      <div class="product-card" data-product-id="${product.id}" data-category="${product.category}" data-rekomendasi="${product.rekomendasi || ''}" data-edukasi="${product.edukasi || ''}">
        <div class="product-image">
          <img src="${product.image_url}" alt="${product.name}" loading="lazy">
        </div>
        <div class="product-info">
          <div class="product-category">${getCategoryDisplayName(product.category)}</div>
          <h3 class="product-name">${product.name}</h3>
          ${priceHTML}
          <div class="product-actions">
            <button class="btn btn-primary btn-add-to-cart" data-product-id="${product.id}">Tambah ke Keranjang</button>
            <button class="btn btn-buy-now" data-product-id="${product.id}">Beli Sekarang</button>
            <button class="wishlist-btn" data-product-id="${product.id}"><i class="far fa-heart"></i></button>
          </div>
        </div>
      </div>
    `;
  }
  
  /**
   * Get display name for category
   */
  function getCategoryDisplayName(category) {
    const categoryNames = {
      'buket': 'Buket Bunga',
      'potong': 'Bunga Potong',
      'rangkaian': 'Rangkaian Bunga',
      'hias': 'Tanaman Hias'
    };
    return categoryNames[category] || category;
  }
  
  /**
   * Load products from API and localStorage
   */
  async function loadProducts(filters = {}) {
    const container = document.getElementById('productsGrid') || document.querySelector('.products-grid');
    
    if (!container) {
      console.warn('Products container not found');
      return;
    }
    
    // Show loading state
    container.innerHTML = '<div class="loading">Loading products...</div>';
    
    try {
      // Build query string from filters
      const queryParams = new URLSearchParams();
      if (filters.category) queryParams.append('category', filters.category);
      if (filters.rekomendasi) queryParams.append('rekomendasi', filters.rekomendasi);
      if (filters.edukasi) queryParams.append('edukasi', filters.edukasi);
      if (filters.search) queryParams.append('search', filters.search);
      
      const url = queryParams.toString() ? `${API_URL}?${queryParams}` : API_URL;
      
      let allProducts = [];
      
      // Try to load from database
      try {
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.success && data.products) {
          allProducts = [...data.products];
        }
      } catch (dbError) {
        console.warn('Failed to load from database:', dbError);
      }
      
      // Load from localStorage
      const localProducts = JSON.parse(localStorage.getItem('bloomifyProducts') || '[]');
      
      // Apply filters to local products
      let filteredLocalProducts = localProducts;
      if (filters.category) {
        filteredLocalProducts = filteredLocalProducts.filter(p => p.category === filters.category);
      }
      if (filters.rekomendasi) {
        filteredLocalProducts = filteredLocalProducts.filter(p => p.rekomendasi === filters.rekomendasi);
      }
      if (filters.edukasi) {
        filteredLocalProducts = filteredLocalProducts.filter(p => p.edukasi === filters.edukasi);
      }
      if (filters.search) {
        filteredLocalProducts = filteredLocalProducts.filter(p => 
          p.name.toLowerCase().includes(filters.search.toLowerCase())
        );
      }
      
      // Merge database and localStorage products
      allProducts = [...allProducts, ...filteredLocalProducts];
      
      if (allProducts.length === 0) {
        container.innerHTML = '<div class="no-products">No products found</div>';
        return;
      }
      
      // Render products
      container.innerHTML = allProducts.map(product => createProductCard(product)).join('');
      
      // Re-initialize product interactions (cart, wishlist, etc.)
      initializeProductInteractions();
      
    } catch (error) {
      console.error('Error loading products:', error);
      
      // Fallback to localStorage only
      const localProducts = JSON.parse(localStorage.getItem('bloomifyProducts') || '[]');
      if (localProducts.length > 0) {
        container.innerHTML = localProducts.map(product => createProductCard(product)).join('');
        initializeProductInteractions();
      } else {
        container.innerHTML = '<div class="error">No products available</div>';
      }
    }
  }
  
  /**
   * Initialize product interactions (add to cart, wishlist, etc.)
   */
  function initializeProductInteractions() {
    // Add to cart buttons
    document.querySelectorAll('.btn-add-to-cart').forEach(btn => {
      btn.addEventListener('click', function() {
        const productId = this.getAttribute('data-product-id');
        addToCart(productId);
      });
    });
    
    // Buy now buttons
    document.querySelectorAll('.btn-buy-now').forEach(btn => {
      btn.addEventListener('click', function() {
        const productId = this.getAttribute('data-product-id');
        buyNow(productId);
      });
    });
    
    // Wishlist buttons
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const productId = this.getAttribute('data-product-id');
        toggleWishlist(productId, this);
      });
    });
  }
  
  /**
   * Add product to cart
   */
  function addToCart(productId) {
    // Implement your cart logic here
    console.log('Add to cart:', productId);
    // You can dispatch a custom event or call existing cart functions
    if (typeof window.addProductToCart === 'function') {
      window.addProductToCart(productId);
    }
  }
  
  /**
   * Buy product now
   */
  function buyNow(productId) {
    // Implement your buy now logic here
    console.log('Buy now:', productId);
    if (typeof window.buyProductNow === 'function') {
      window.buyProductNow(productId);
    }
  }
  
  /**
   * Toggle wishlist
   */
  function toggleWishlist(productId, button) {
    // Implement your wishlist logic here
    console.log('Toggle wishlist:', productId);
    const icon = button.querySelector('i');
    if (icon.classList.contains('far')) {
      icon.classList.remove('far');
      icon.classList.add('fas');
    } else {
      icon.classList.remove('fas');
      icon.classList.add('far');
    }
    
    if (typeof window.toggleProductWishlist === 'function') {
      window.toggleProductWishlist(productId);
    }
  }
  
  /**
   * Setup filter buttons
   */
  function setupFilters() {
    const filterButtons = document.querySelectorAll('[data-filter]');
    
    filterButtons.forEach(btn => {
      btn.addEventListener('click', function() {
        const filterType = this.getAttribute('data-filter-type') || 'category';
        const filterValue = this.getAttribute('data-filter');
        
        // Remove active class from siblings
        const siblings = this.parentElement.querySelectorAll('[data-filter]');
        siblings.forEach(s => s.classList.remove('active'));
        this.classList.add('active');
        
        // Load products with filter
        const filters = {};
        if (filterValue !== 'all') {
          filters[filterType] = filterValue;
        }
        
        loadProducts(filters);
      });
    });
  }
  
  /**
   * Setup search
   */
  function setupSearch() {
    const searchInput = document.getElementById('productSearch');
    const searchBtn = document.getElementById('searchBtn');
    
    if (searchInput && searchBtn) {
      searchBtn.addEventListener('click', () => {
        const searchTerm = searchInput.value.trim();
        loadProducts({ search: searchTerm });
      });
      
      searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          const searchTerm = searchInput.value.trim();
          loadProducts({ search: searchTerm });
        }
      });
    }
  }
  
  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      loadProducts();
      setupFilters();
      setupSearch();
    });
  } else {
    loadProducts();
    setupFilters();
    setupSearch();
  }
  
  // Expose functions globally for external use
  window.BloomifyProducts = {
    loadProducts,
    setupFilters,
    setupSearch
  };
  
})();
