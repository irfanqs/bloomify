// script.js - Versi Lengkap untuk Dashboard Admin Bloomify
document.addEventListener('DOMContentLoaded', function() {
  // ========== GLOBAL VARIABLES ==========
  let products = JSON.parse(localStorage.getItem('bloomifyProducts')) || [
    {
      id: 1,
      name: "Buket Mawar Romantis",
      category: "buket",
      price: 250000,
      stock: "In Stock",
      image: "https://images.unsplash.com/photo-1519238263530-99c7d3a5d316?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      rekomendasi: "valentine",
      edukasi: "kesehatanmental",
      sales: 45,
      createdAt: "2023-03-01"
    },
    {
      id: 2,
      name: "Bunga Lili Elegan",
      category: "potong",
      price: 180000,
      stock: "Low Stock",
      image: "https://images.unsplash.com/photo-1516048015710-7a3b4c86be43?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      rekomendasi: "pernikahan",
      edukasi: "aromatherapy",
      sales: 32,
      createdAt: "2023-03-02"
    },
    {
      id: 3,
      name: "Buket Anggrek Bulan Pink",
      category: "buket",
      price: 320000,
      stock: "In Stock",
      image: "https://images.unsplash.com/photo-1562690868-60bbe7293e94?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      rekomendasi: "hariibu",
      edukasi: "kesehatanmental",
      sales: 28,
      createdAt: "2023-03-03"
    },
    {
      id: 4,
      name: "Rangkaian Bunga Segar",
      category: "rangkaian",
      price: 420000,
      stock: "In Stock",
      image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      rekomendasi: "wisuda",
      edukasi: "kesehatanfisik",
      sales: 37,
      createdAt: "2023-03-04"
    },
    {
      id: 5,
      name: "Tanaman Hias Monstera",
      category: "hias",
      price: 150000,
      stock: "Out of Stock",
      image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      rekomendasi: "harinasional",
      edukasi: "kesehatanfisik",
      sales: 19,
      createdAt: "2023-03-05"
    },
    {
      id: 6,
      name: "Bunga Matahari Cerah",
      category: "potong",
      price: 95000,
      stock: "In Stock",
      image: "https://images.unsplash.com/photo-1597848212624-e8272e0256f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      rekomendasi: "ulangtahun",
      edukasi: "kesehatanmental",
      sales: 41,
      createdAt: "2023-03-06"
    }
  ];

  // Save products to localStorage
  function saveProducts() {
    localStorage.setItem('bloomifyProducts', JSON.stringify(products));
  }

  // ========== NAVIGATION SYSTEM ==========
  const navItems = document.querySelectorAll('.nav-item');
  const pageContents = document.querySelectorAll('.page-content');
  
  navItems.forEach(item => {
    item.addEventListener('click', function() {
      const pageId = this.getAttribute('data-page');
      
      // Update active nav item
      navItems.forEach(nav => nav.classList.remove('active'));
      this.classList.add('active');
      
      // Show selected page
      pageContents.forEach(page => {
        page.classList.remove('active');
        if (page.id === pageId) {
          page.classList.add('active');
          // Load specific content for each page
          switch(pageId) {
            case 'products':
              renderProducts();
              break;
            case 'dashboard':
              updateDashboardStats();
              break;
            case 'orders':
              renderOrders();
              break;
            case 'customers':
              renderCustomers();
              break;
            case 'analytics':
              initializeAnalyticsCharts();
              break;
          }
        }
      });
    });
  });

  // ========== DASHBOARD FUNCTIONALITY ==========
  function updateDashboardStats() {
    // Calculate total revenue
    const totalRevenue = products.reduce((sum, product) => {
      return sum + (product.price * product.sales);
    }, 0);
    
    // Calculate total sales
    const totalSales = products.reduce((sum, product) => {
      return sum + product.sales;
    }, 0);
    
    // Update sales amount
    const salesAmount = document.querySelector('.card-1 .amount');
    if (salesAmount) {
      salesAmount.textContent = `Rp ${(totalRevenue).toLocaleString('id-ID')}`;
    }
    
    // Update revenue amount
    const revenueAmount = document.querySelector('.card-2 .amount');
    if (revenueAmount) {
      const revenue = totalRevenue * 0.55; // 55% of total as profit
      revenueAmount.textContent = `Rp ${Math.round(revenue).toLocaleString('id-ID')}`;
    }
    
    // Update expenses amount
    const expensesAmount = document.querySelector('.card-3 .amount');
    if (expensesAmount) {
      const expenses = totalRevenue * 0.45; // 45% of total as expenses
      expensesAmount.textContent = `Rp ${Math.round(expenses).toLocaleString('id-ID')}`;
    }
  }

  // ========== PRODUCTS MANAGEMENT SYSTEM ==========
  // Render all products
  function renderProducts(filter = 'all') {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    let filteredProducts = products;
    
    if (filter !== 'all') {
      filteredProducts = products.filter(product => {
        return product.category === filter || 
               product.rekomendasi === filter || 
               product.edukasi === filter;
      });
    }
    
    if (filteredProducts.length === 0) {
      productsGrid.innerHTML = `
        <div class="no-products">
          <i class="fas fa-box-open"></i>
          <h3>No products found</h3>
          <p>Try a different filter or add new products</p>
        </div>
      `;
      return;
    }
    
    filteredProducts.forEach(product => {
      const productCard = document.createElement('div');
      productCard.className = 'product-card';
      productCard.setAttribute('data-id', product.id);
      
      // Determine stock badge color
      let stockClass = '';
      switch(product.stock) {
        case 'In Stock':
          stockClass = 'in-stock';
          break;
        case 'Low Stock':
          stockClass = 'low-stock';
          break;
        case 'Out of Stock':
          stockClass = 'out-of-stock';
          break;
      }
      
      productCard.innerHTML = `
        <div class="product-image">
          <img src="${product.image}" alt="${product.name}">
          <div class="product-actions">
            <button class="action-btn edit-btn" data-id="${product.id}">
              <i class="fas fa-edit"></i>
            </button>
            <button class="action-btn delete-btn" data-id="${product.id}">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
        <div class="product-info">
          <h3 class="product-name">${product.name}</h3>
          <div class="product-meta">
            <span class="product-category">${getCategoryName(product.category)}</span>
            <span class="product-price">Rp ${product.price.toLocaleString('id-ID')}</span>
          </div>
          <div class="product-tags">
            ${product.rekomendasi ? `<span class="tag tag-rekomendasi">${getRekomendasiName(product.rekomendasi)}</span>` : ''}
            ${product.edukasi ? `<span class="tag tag-edukasi">${getEdukasiName(product.edukasi)}</span>` : ''}
          </div>
          <div class="product-footer">
            <span class="stock-badge ${stockClass}">${product.stock}</span>
            <span class="sales-count">${product.sales} sold</span>
          </div>
        </div>
        <div class="product-checkbox">
          <input type="checkbox" class="select-product" data-id="${product.id}">
        </div>
      `;
      
      productsGrid.appendChild(productCard);
    });
    
    // Add event listeners to action buttons
    document.querySelectorAll('.edit-btn').forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        const productId = parseInt(this.getAttribute('data-id'));
        editProduct(productId);
      });
    });
    
    document.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        const productId = parseInt(this.getAttribute('data-id'));
        deleteSingleProduct(productId);
      });
    });
    
    // Add selection functionality
    document.querySelectorAll('.select-product').forEach(checkbox => {
      checkbox.addEventListener('change', updateDeleteButtonState);
    });
  }
  
  // Category name mapping
  function getCategoryName(categoryCode) {
    const categories = {
      'buket': 'Buket Bunga',
      'potong': 'Bunga Potong',
      'rangkaian': 'Rangkaian Bunga',
      'hias': 'Tanaman Hias'
    };
    return categories[categoryCode] || categoryCode;
  }
  
  function getRekomendasiName(rekomendasiCode) {
    const rekomendasi = {
      'pernikahan': 'Pernikahan',
      'ulangtahun': 'Ulang Tahun',
      'wisuda': 'Wisuda',
      'hariibu': 'Hari Ibu',
      'hariguru': 'Hari Guru',
      'valentine': 'Valentine',
      'pemakaman': 'Pemakaman',
      'keagamaan': 'Keagamaan',
      'harinasional': 'Hari Nasional'
    };
    return rekomendasi[rekomendasiCode] || rekomendasiCode;
  }
  
  function getEdukasiName(edukasiCode) {
    const edukasi = {
      'kesehatanmental': 'Kesehatan Mental',
      'aromatherapy': 'Aromaterapi',
      'kesehatanfisik': 'Kesehatan Fisik',
      'tradisional': 'Pengobatan Tradisional'
    };
    return edukasi[edukasiCode] || edukasiCode;
  }

  // ========== PRODUCT FILTERS ==========
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      
      const filter = this.getAttribute('data-filter');
      renderProducts(filter);
    });
  });

  // ========== MODAL FUNCTIONALITY ==========
  const addProductBtn = document.getElementById('addProductBtn');
  const addProductModal = document.getElementById('addProductModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const cancelBtn = document.getElementById('cancelBtn');
  const productForm = document.getElementById('productForm');
  let isEditing = false;
  let currentEditId = null;

  // Show modal
  if (addProductBtn) {
    addProductBtn.addEventListener('click', function() {
      isEditing = false;
      currentEditId = null;
      resetForm();
      document.querySelector('.modal-title').textContent = 'Add New Product';
      addProductModal.style.display = 'flex';
    });
  }

  // Close modal
  function closeModal() {
    addProductModal.style.display = 'none';
    resetForm();
  }

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

  // Close modal when clicking outside
  window.addEventListener('click', function(e) {
    if (e.target === addProductModal) {
      closeModal();
    }
  });

  // ========== FORM FUNCTIONALITY ==========
  // Category selection
  const categoryOptions = document.querySelectorAll('.category-option[data-category]');
  const rekomendasiOptions = document.querySelectorAll('.category-option[data-rekomendasi]');
  const edukasiOptions = document.querySelectorAll('.category-option[data-edukasi]');

  categoryOptions.forEach(option => {
    option.addEventListener('click', function() {
      categoryOptions.forEach(opt => opt.classList.remove('selected'));
      this.classList.add('selected');
      document.getElementById('productCategory').value = this.getAttribute('data-category');
    });
  });

  rekomendasiOptions.forEach(option => {
    option.addEventListener('click', function() {
      rekomendasiOptions.forEach(opt => opt.classList.remove('selected'));
      this.classList.add('selected');
      document.getElementById('productRekomendasi').value = this.getAttribute('data-rekomendasi');
    });
  });

  edukasiOptions.forEach(option => {
    option.addEventListener('click', function() {
      edukasiOptions.forEach(opt => opt.classList.remove('selected'));
      this.classList.add('selected');
      document.getElementById('productEdukasi').value = this.getAttribute('data-edukasi');
    });
  });

  // Image upload functionality
  const productImageInput = document.getElementById('productImage');
  const browseBtn = document.getElementById('browseBtn');
  const previewImage = document.getElementById('previewImage');
  const imagePreview = document.getElementById('imagePreview');
  const removeImageBtn = document.getElementById('removeImageBtn');
  const fileUploadContainer = document.getElementById('fileUploadContainer');
  let uploadedImage = null;

  if (browseBtn) {
    browseBtn.addEventListener('click', function() {
      productImageInput.click();
    });
  }

  if (productImageInput) {
    productImageInput.addEventListener('change', function() {
      const file = this.files[0];
      if (file) {
        if (file.size > 5 * 1024 * 1024) { // 5MB limit
          Swal.fire('Error', 'File size must be less than 5MB', 'error');
          return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
          previewImage.src = e.target.result;
          imagePreview.style.display = 'block';
          uploadedImage = e.target.result;
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // Drag and drop functionality
  if (fileUploadContainer) {
    fileUploadContainer.addEventListener('dragover', function(e) {
      e.preventDefault();
      this.classList.add('dragover');
    });
    
    fileUploadContainer.addEventListener('dragleave', function() {
      this.classList.remove('dragover');
    });
    
    fileUploadContainer.addEventListener('drop', function(e) {
      e.preventDefault();
      this.classList.remove('dragover');
      
      const files = e.dataTransfer.files;
      if (files.length > 0) {
        const file = files[0];
        if (file.type.startsWith('image/')) {
          if (file.size > 5 * 1024 * 1024) {
            Swal.fire('Error', 'File size must be less than 5MB', 'error');
            return;
          }
          
          const reader = new FileReader();
          reader.onload = function(e) {
            previewImage.src = e.target.result;
            imagePreview.style.display = 'block';
            uploadedImage = e.target.result;
          };
          reader.readAsDataURL(file);
        } else {
          Swal.fire('Error', 'Please upload an image file', 'error');
        }
      }
    });
  }

  if (removeImageBtn) {
    removeImageBtn.addEventListener('click', function() {
      previewImage.src = '';
      imagePreview.style.display = 'none';
      uploadedImage = null;
      productImageInput.value = '';
    });
  }

  // Form submission
  if (productForm) {
    productForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const productName = document.getElementById('productName').value.trim();
      const productCategory = document.getElementById('productCategory').value;
      const productRekomendasi = document.getElementById('productRekomendasi').value;
      const productEdukasi = document.getElementById('productEdukasi').value;
      const productPrice = parseInt(document.getElementById('productPrice').value);
      const productStock = document.getElementById('productStock').value;
      
      // Validation
      if (!productName || !productCategory || !productPrice || !productStock) {
        Swal.fire('Error', 'Please fill all required fields', 'error');
        return;
      }
      
      if (productPrice < 1000) {
        Swal.fire('Error', 'Price must be at least Rp 1,000', 'error');
        return;
      }
      
      if (isEditing) {
        // Edit existing product
        const index = products.findIndex(p => p.id === currentEditId);
        if (index !== -1) {
          products[index] = {
            ...products[index],
            name: productName,
            category: productCategory,
            price: productPrice,
            stock: productStock,
            rekomendasi: productRekomendasi || null,
            edukasi: productEdukasi || null,
            image: uploadedImage || products[index].image
          };
          
          Swal.fire('Success!', 'Product updated successfully', 'success');
        }
      } else {
        // Add new product
        const newProduct = {
          id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
          name: productName,
          category: productCategory,
          price: productPrice,
          stock: productStock,
          image: uploadedImage || 'https://images.unsplash.com/photo-1519238263530-99c7d3a5d316?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          rekomendasi: productRekomendasi || null,
          edukasi: productEdukasi || null,
          sales: Math.floor(Math.random() * 50) + 1,
          createdAt: new Date().toISOString().split('T')[0]
        };
        
        products.push(newProduct);
        Swal.fire('Success!', 'Product added successfully', 'success');
      }
      
      saveProducts();
      renderProducts();
      updateDashboardStats();
      closeModal();
    });
  }

  // Edit product
  function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    isEditing = true;
    currentEditId = productId;
    
    // Fill form with product data
    document.getElementById('productName').value = product.name;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productStock').value = product.stock;
    
    // Select category
    categoryOptions.forEach(option => {
      if (option.getAttribute('data-category') === product.category) {
        option.classList.add('selected');
        document.getElementById('productCategory').value = product.category;
      } else {
        option.classList.remove('selected');
      }
    });
    
    // Select rekomendasi
    if (product.rekomendasi) {
      rekomendasiOptions.forEach(option => {
        if (option.getAttribute('data-rekomendasi') === product.rekomendasi) {
          option.classList.add('selected');
          document.getElementById('productRekomendasi').value = product.rekomendasi;
        } else {
          option.classList.remove('selected');
        }
      });
    }
    
    // Select edukasi
    if (product.edukasi) {
      edukasiOptions.forEach(option => {
        if (option.getAttribute('data-edukasi') === product.edukasi) {
          option.classList.add('selected');
          document.getElementById('productEdukasi').value = product.edukasi;
        } else {
          option.classList.remove('selected');
        }
      });
    }
    
    // Set image preview
    if (product.image) {
      previewImage.src = product.image;
      imagePreview.style.display = 'block';
      uploadedImage = product.image;
    }
    
    // Update modal title
    document.querySelector('.modal-title').textContent = 'Edit Product';
    addProductModal.style.display = 'flex';
  }

  // Reset form
  function resetForm() {
    productForm.reset();
    categoryOptions.forEach(opt => opt.classList.remove('selected'));
    rekomendasiOptions.forEach(opt => opt.classList.remove('selected'));
    edukasiOptions.forEach(opt => opt.classList.remove('selected'));
    previewImage.src = '';
    imagePreview.style.display = 'none';
    uploadedImage = null;
    productImageInput.value = '';
    isEditing = false;
    currentEditId = null;
  }

  // ========== DELETE FUNCTIONALITY ==========
  // Delete single product
  function deleteSingleProduct(productId) {
    Swal.fire({
      title: 'Delete Product?',
      text: 'Are you sure you want to delete this product?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        products = products.filter(p => p.id !== productId);
        saveProducts();
        renderProducts();
        updateDashboardStats();
        Swal.fire('Deleted!', 'Product has been deleted.', 'success');
      }
    });
  }

  // Delete multiple products
  const deleteProductsBtn = document.getElementById('deleteProductsBtn');
  if (deleteProductsBtn) {
    deleteProductsBtn.addEventListener('click', function() {
      const selectedProducts = Array.from(document.querySelectorAll('.select-product:checked'))
        .map(checkbox => parseInt(checkbox.getAttribute('data-id')));
      
      if (selectedProducts.length === 0) {
        Swal.fire('Info', 'Please select at least one product to delete', 'info');
        return;
      }
      
      Swal.fire({
        title: `Delete ${selectedProducts.length} Products?`,
        text: 'This action cannot be undone!',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: `Yes, delete ${selectedProducts.length} products!`
      }).then((result) => {
        if (result.isConfirmed) {
          products = products.filter(p => !selectedProducts.includes(p.id));
          saveProducts();
          renderProducts();
          updateDashboardStats();
          Swal.fire('Deleted!', `${selectedProducts.length} products have been deleted.`, 'success');
        }
      });
    });
  }

  // Update delete button state
  function updateDeleteButtonState() {
    const selectedCount = document.querySelectorAll('.select-product:checked').length;
    const deleteBtn = document.getElementById('deleteProductsBtn');
    if (deleteBtn) {
      if (selectedCount > 0) {
        deleteBtn.innerHTML = `<i class="fas fa-trash"></i> Delete (${selectedCount})`;
        deleteBtn.classList.add('has-selection');
      } else {
        deleteBtn.innerHTML = `<i class="fas fa-trash"></i> Delete Products`;
        deleteBtn.classList.remove('has-selection');
      }
    }
  }

  // ========== LOGOUT FUNCTIONALITY ==========
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
      Swal.fire({
        title: 'Logout?',
        text: 'Are you sure you want to logout?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, logout!'
      }).then((result) => {
        if (result.isConfirmed) {
          Swal.fire({
            title: 'Logged Out!',
            text: 'You have been successfully logged out.',
            icon: 'success',
            timer: 1500,
            showConfirmButton: false
          }).then(() => {
            // In a real app, you would clear session/token and redirect
            // window.location.href = 'login.html';
          });
        }
      });
    });
  }

  // ========== PROGRESS CIRCLES ANIMATION ==========
  const progressCircles = document.querySelectorAll('.progress-circle');
  progressCircles.forEach(circle => {
    const progress = circle.getAttribute('data-progress');
    circle.style.setProperty('--progress', progress + '%');
  });

  // ========== ANALYTICS CHARTS ==========
  function initializeAnalyticsCharts() {
    // Sales Chart
    const salesCtx = document.getElementById('salesChart');
    if (salesCtx) {
      const salesData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        datasets: [{
          label: 'Monthly Sales (in millions)',
          data: [12, 19, 15, 25, 22, 30, 28],
          backgroundColor: 'rgba(54, 162, 235, 0.5)',
          borderColor: 'rgba(54, 162, 235, 1)',
          borderWidth: 2,
          fill: true,
          tension: 0.4
        }]
      };
      
      new Chart(salesCtx, {
        type: 'line',
        data: salesData,
        options: {
          responsive: true,
          plugins: {
            legend: {
              position: 'top',
            }
          }
        }
      });
    }
    
    // Demographics Chart
    const demographicsCtx = document.getElementById('demographicsChart');
    if (demographicsCtx) {
      new Chart(demographicsCtx, {
        type: 'doughnut',
        data: {
          labels: ['18-25', '26-35', '36-45', '46-55', '56+'],
          datasets: [{
            data: [25, 35, 20, 15, 5],
            backgroundColor: [
              '#FF6384',
              '#36A2EB',
              '#FFCE56',
              '#4BC0C0',
              '#9966FF'
            ]
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              position: 'right',
            }
          }
        }
      });
    }
    
    // Products Performance Chart
    const productsCtx = document.getElementById('productsChart');
    if (productsCtx) {
      // Get top 5 products by sales
      const topProducts = [...products]
        .sort((a, b) => b.sales - a.sales)
        .slice(0, 5);
      
      new Chart(productsCtx, {
        type: 'bar',
        data: {
          labels: topProducts.map(p => p.name.substring(0, 15) + '...'),
          datasets: [{
            label: 'Units Sold',
            data: topProducts.map(p => p.sales),
            backgroundColor: 'rgba(75, 192, 192, 0.6)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: true
            }
          }
        }
      });
    }
    
    // Revenue by Category Chart
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx) {
      const categories = ['buket', 'potong', 'rangkaian', 'hias'];
      const revenueData = categories.map(category => {
        const categoryProducts = products.filter(p => p.category === category);
        return categoryProducts.reduce((sum, product) => sum + (product.price * product.sales), 0);
      });
      
      new Chart(revenueCtx, {
        type: 'polarArea',
        data: {
          labels: ['Buket', 'Potong', 'Rangkaian', 'Tanaman Hias'],
          datasets: [{
            data: revenueData,
            backgroundColor: [
              'rgba(255, 99, 132, 0.6)',
              'rgba(54, 162, 235, 0.6)',
              'rgba(255, 206, 86, 0.6)',
              'rgba(75, 192, 192, 0.6)'
            ]
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              position: 'right',
            }
          }
        }
      });
    }
  }

  // ========== REVIEW CHART ==========
  const reviewCtx = document.getElementById('reviewChart');
  if (reviewCtx) {
    new Chart(reviewCtx, {
      type: 'line',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
          label: 'Customer Satisfaction (%)',
          data: [75, 80, 85, 82, 88, 90, 92],
          borderColor: '#4CAF50',
          backgroundColor: 'rgba(76, 175, 80, 0.1)',
          fill: true,
          tension: 0.4,
          borderWidth: 3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: false,
            min: 70,
            max: 100
          }
        }
      }
    });
  }

  // ========== ORDERS PAGE ==========
  function renderOrders() {
    // This would typically fetch orders from an API
    // For now, we'll just ensure the page loads correctly
  }

  // ========== CUSTOMERS PAGE ==========
  function renderCustomers() {
    // This would typically fetch customers from an API
    // For now, we'll just ensure the page loads correctly
  }

  // ========== INITIALIZATION ==========
  // Initialize on page load
  renderProducts();
  updateDashboardStats();
  
  // Set current page based on active nav
  const activeNav = document.querySelector('.nav-item.active');
  if (activeNav) {
    const pageId = activeNav.getAttribute('data-page');
    if (pageId === 'analytics') {
      setTimeout(initializeAnalyticsCharts, 100);
    }
  }
});

// ========== ADDITIONAL UTILITY FUNCTIONS ==========
function formatCurrency(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount);
}

function formatDate(dateString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('id-ID', options);
}

// ========== KEYBOARD SHORTCUTS ==========
document.addEventListener('keydown', function(e) {
  // Ctrl + N to add new product
  if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
    e.preventDefault();
    const addBtn = document.getElementById('addProductBtn');
    if (addBtn) addBtn.click();
  }
  
  // Escape to close modal
  if (e.key === 'Escape') {
    const modal = document.getElementById('addProductModal');
    if (modal && modal.style.display === 'flex') {
      modal.style.display = 'none';
      document.getElementById('productForm').reset();
    }
  }
});

// ========== HELPER FUNCTIONS FOR UI ==========
function showLoading() {
  Swal.fire({
    title: 'Loading...',
    allowOutsideClick: false,
    didOpen: () => {
      Swal.showLoading();
    }
  });
}

function hideLoading() {
  Swal.close();
}