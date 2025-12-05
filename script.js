  // script.js

  // Fungsi untuk membuat progress circle dengan white glowing effect
  function createProgressCircles() {
    const circles = document.querySelectorAll('.progress-circle');
    circles.forEach(circle => {
      const progress = parseInt(circle.getAttribute('data-progress'), 10);
      
      // Membuat SVG untuk progress ring
      const svgNS = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("width", "60");
      svg.setAttribute("height", "60");
      
      const circleBg = document.createElementNS(svgNS, "circle");
      circleBg.setAttribute("cx", "30");
      circleBg.setAttribute("cy", "30");
      circleBg.setAttribute("r", "25");
      circleBg.setAttribute("stroke", "rgba(255,255,255,0.3)");
      circleBg.setAttribute("stroke-width", "6");
      circleBg.setAttribute("fill", "none");
      svg.appendChild(circleBg);
      
      const circleProgress = document.createElementNS(svgNS, "circle");
      circleProgress.setAttribute("cx", "30");
      circleProgress.setAttribute("cy", "30");
      circleProgress.setAttribute("r", "25");
      circleProgress.setAttribute("stroke", "#fff");
      circleProgress.setAttribute("stroke-width", "6");
      circleProgress.setAttribute("fill", "none");
      circleProgress.setAttribute("stroke-linecap", "round");
      circleProgress.setAttribute("transform", "rotate(-90 30 30)");
      circleProgress.style.strokeDasharray = 2 * Math.PI * 25;
      circleProgress.style.strokeDashoffset = 2 * Math.PI * 25 * (1 - progress / 100);
      circleProgress.style.filter = "drop-shadow(0 0 4px white)";
      svg.appendChild(circleProgress);
      
      const text = document.createElementNS(svgNS, "text");
      text.setAttribute("x", "30");
      text.setAttribute("y", "35");
      text.setAttribute("fill", "white");
      text.setAttribute("font-size", "14");
      text.setAttribute("font-weight", "700");
      text.setAttribute("text-anchor", "middle");
      text.textContent = progress + "%";
      svg.appendChild(text);
      
      circle.appendChild(svg);
    });
  }

  // Chart.js untuk customer review graph
  function loadReviewChart() {
    const ctx = document.getElementById('reviewChart').getContext('2d');

    const gradient = ctx.createLinearGradient(0, 0, 0, 150);
    gradient.addColorStop(0, 'rgba(224,87,128,0.4)');
    gradient.addColorStop(1, 'rgba(255,122,162,0.1)');

    const chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['02:00', '03:00', '04:00', '05:00', '06:00'],
        datasets: [{
          label: "Customer Review",
          data: [12, 19, 8, 15, 10],
          fill: true,
          backgroundColor: gradient,
          borderColor: '#E05780',
          borderWidth: 3,
          tension: 0.4,
          pointRadius: 0,
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            display: false
          },
          x: {
            grid: { display: false }
          }
        }
      }
    });
  }

  // Navigation functionality
  function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const pageContents = document.querySelectorAll('.page-content');
    
    navItems.forEach(item => {
      item.addEventListener('click', function() {
        // Remove active class from all nav items
        navItems.forEach(nav => nav.classList.remove('active'));
        
        // Add active class to clicked nav item
        this.classList.add('active');
        
        // Hide all page contents
        pageContents.forEach(page => page.classList.remove('active'));
        
        // Show the selected page content
        const pageId = this.getAttribute('data-page');
        document.getElementById(pageId).classList.add('active');
      });
    });
  }

  // Logout functionality dengan SweetAlert
  function setupLogout() {
    const logoutBtn = document.getElementById('logoutBtn');
    logoutBtn.addEventListener('click', function() {
      Swal.fire({
        title: 'Logout?',
        text: 'Apakah Anda yakin ingin keluar dari Bloomify Admin?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Ya, Logout',
        cancelButtonText: 'Batal',
        customClass: {
          popup: 'swal2-popup',
          title: 'swal2-title',
          htmlContainer: 'swal2-html-container',
          confirmButton: 'swal2-confirm',
          cancelButton: 'swal2-cancel'
        },
        buttonsStyling: false
      }).then((result) => {
        if (result.isConfirmed) {
          Swal.fire({
            title: 'Berhasil Logout!',
            text: 'Anda telah berhasil logout dari Bloomify Admin.',
            icon: 'success',
            confirmButtonText: 'OK',
            customClass: {
              popup: 'swal2-popup',
              title: 'swal2-title',
              htmlContainer: 'swal2-html-container',
              confirmButton: 'swal2-confirm'
            },
            buttonsStyling: false
          }).then(() => {
            // Logout dari server dan redirect ke home page
            fetch('api/auth.php', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                action: 'logout'
              })
            }).then(() => {
              localStorage.removeItem('bloomifyCurrentUser');
              window.location.href = 'home_page.html';
            });
          });
        }
      });
    });
  }

  // Analytics charts
  function loadAnalyticsCharts() {
    // Sales Chart
    const salesCtx = document.getElementById('salesChart').getContext('2d');
    const salesChart = new Chart(salesCtx, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Sales (Rp)',
          data: [12000000, 19000000, 15000000, 25000000, 22000000, 30000000],
          backgroundColor: '#FF97B7',
          borderColor: '#E05780',
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false }
        }
      }
    });

    // Demographics Chart
    const demoCtx = document.getElementById('demographicsChart').getContext('2d');
    const demoChart = new Chart(demoCtx, {
      type: 'doughnut',
      data: {
        labels: ['18-25', '26-35', '36-45', '46-55', '55+'],
        datasets: [{
          data: [25, 35, 20, 12, 8],
          backgroundColor: [
            '#FFC4D6',
            '#FF97B7',
            '#FF7AA2',
            '#E05780',
            '#FFCAD4'
          ]
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    });

    // Products Chart
    const productsCtx = document.getElementById('productsChart').getContext('2d');
    const productsChart = new Chart(productsCtx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Buket Mawar Romantis',
          data: [120, 150, 180, 90, 130, 200],
          borderColor: '#FF7AA2',
          backgroundColor: 'rgba(255, 122, 162, 0.1)',
          tension: 0.4
        }, {
          label: 'Bunga Lili Elegan',
          data: [80, 100, 120, 150, 110, 130],
          borderColor: '#FF97B7',
          backgroundColor: 'rgba(255, 151, 183, 0.1)',
          tension: 0.4
        }]
      },
      options: {
        responsive: true
      }
    });

    // Revenue Chart
    const revenueCtx = document.getElementById('revenueChart').getContext('2d');
    const revenueChart = new Chart(revenueCtx, {
      type: 'pie',
      data: {
        labels: ['Buket', 'Bunga Potong', 'Rangkaian Bunga', 'Tanaman Hias'],
        datasets: [{
          data: [65, 20, 10, 5],
          backgroundColor: [
            '#FFC4D6',
            '#FF97B7',
            '#FF7AA2',
            '#E05780'
          ]
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    });
  }

  // Product Management dengan Kategori Baru
  function setupProductManagement() {
    const addProductBtn = document.getElementById('addProductBtn');
    const addProductModal = document.getElementById('addProductModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const cancelBtn = document.getElementById('cancelBtn');
    const productForm = document.getElementById('productForm');
    const productsGrid = document.getElementById('productsGrid');
    
    // Elemen untuk upload foto
    const fileUploadContainer = document.getElementById('fileUploadContainer');
    const browseBtn = document.getElementById('browseBtn');
    const productImage = document.getElementById('productImage');
    const imagePreview = document.getElementById('imagePreview');
    const previewImage = document.getElementById('previewImage');
    const removeImageBtn = document.getElementById('removeImageBtn');

    // Elemen untuk kategori baru
    const categoryOptions = document.querySelectorAll('.category-option[data-category]');
    const rekomendasiOptions = document.querySelectorAll('.category-option[data-rekomendasi]');
    const edukasiOptions = document.querySelectorAll('.category-option[data-edukasi]');
    
    const productCategoryInput = document.getElementById('productCategory');
    const productRekomendasiInput = document.getElementById('productRekomendasi');
    const productEdukasiInput = document.getElementById('productEdukasi');

    let uploadedImage = null;
    let uploadedFile = null; // Store the actual file object
    let selectedCategory = null;
    let selectedRekomendasi = null;
    let selectedEdukasi = null;

    // Open modal
    addProductBtn.addEventListener('click', () => {
      addProductModal.style.display = 'flex';
    });

    // Close modal
    function closeModal() {
      addProductModal.style.display = 'none';
      productForm.reset();
      resetImageUpload();
      resetCategorySelections();
    }

    closeModalBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
      if (e.target === addProductModal) {
        closeModal();
      }
    });

    // Reset category selections
    function resetCategorySelections() {
      categoryOptions.forEach(option => option.classList.remove('selected'));
      rekomendasiOptions.forEach(option => option.classList.remove('selected'));
      edukasiOptions.forEach(option => option.classList.remove('selected'));
      selectedCategory = null;
      selectedRekomendasi = null;
      selectedEdukasi = null;
      productCategoryInput.value = '';
      productRekomendasiInput.value = '';
      productEdukasiInput.value = '';
    }

    // Category selection
    categoryOptions.forEach(option => {
      option.addEventListener('click', () => {
        categoryOptions.forEach(opt => opt.classList.remove('selected'));
        option.classList.add('selected');
        selectedCategory = option.getAttribute('data-category');
        productCategoryInput.value = selectedCategory;
      });
    });

    // Rekomendasi selection
    rekomendasiOptions.forEach(option => {
      option.addEventListener('click', () => {
        rekomendasiOptions.forEach(opt => opt.classList.remove('selected'));
        option.classList.add('selected');
        selectedRekomendasi = option.getAttribute('data-rekomendasi');
        productRekomendasiInput.value = selectedRekomendasi;
      });
    });

    // Edukasi selection
    edukasiOptions.forEach(option => {
      option.addEventListener('click', () => {
        edukasiOptions.forEach(opt => opt.classList.remove('selected'));
        option.classList.add('selected');
        selectedEdukasi = option.getAttribute('data-edukasi');
        productEdukasiInput.value = selectedEdukasi;
      });
    });

    // File upload functionality
    browseBtn.addEventListener('click', () => {
      productImage.click();
    });

    productImage.addEventListener('change', handleFileSelect);

    // Drag and drop functionality
    fileUploadContainer.addEventListener('dragover', (e) => {
      e.preventDefault();
      fileUploadContainer.classList.add('dragover');
    });

    fileUploadContainer.addEventListener('dragleave', () => {
      fileUploadContainer.classList.remove('dragover');
    });

    fileUploadContainer.addEventListener('drop', (e) => {
      e.preventDefault();
      fileUploadContainer.classList.remove('dragover');
      
      const files = e.dataTransfer.files;
      if (files.length > 0) {
        productImage.files = files;
        handleFileSelect({ target: productImage });
      }
    });

    // Remove image
    removeImageBtn.addEventListener('click', resetImageUpload);

    function handleFileSelect(e) {
      const file = e.target.files[0];
      
      if (file) {
        // Check file type
        if (!file.type.match('image.*')) {
          Swal.fire({
            title: 'Invalid File',
            text: 'Please select an image file (JPG, PNG, GIF).',
            icon: 'error',
            confirmButtonText: 'OK'
          });
          return;
        }
        
        // Check file size (5MB max)
        if (file.size > 5 * 1024 * 1024) {
          Swal.fire({
            title: 'File Too Large',
            text: 'Please select an image smaller than 5MB.',
            icon: 'error',
            confirmButtonText: 'OK'
          });
          return;
        }
        
        const reader = new FileReader();
        
        reader.onload = function(e) {
          previewImage.src = e.target.result;
          imagePreview.style.display = 'block';
          uploadedImage = e.target.result;
          uploadedFile = file; // Store the file object for upload
        };
        
        reader.readAsDataURL(file);
      }
    }

    function resetImageUpload() {
      productImage.value = '';
      imagePreview.style.display = 'none';
      previewImage.src = '';
      uploadedImage = null;
      uploadedFile = null;
    }

    // Generate product ID
    function generateProductId() {
      return 'prod_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    // Add new product
    productForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const productName = document.getElementById('productName').value;
      const productCategory = document.getElementById('productCategory').value;
      const productPrice = document.getElementById('productPrice').value;
      const productStock = document.getElementById('productStock').value;
      
      // Validate inputs
      if (!productName || !productCategory || !productPrice) {
        Swal.fire({
          title: 'Fields Required',
          text: 'Please fill in all required fields.',
          icon: 'warning',
          confirmButtonText: 'OK'
        });
        return;
      }
      
      if (!uploadedFile) {
        Swal.fire({
          title: 'Image Required',
          text: 'Please upload an image for the product.',
          icon: 'warning',
          confirmButtonText: 'OK'
        });
        return;
      }
      
      try {
        // First upload image to server
        const imageFormData = new FormData();
        imageFormData.append('image', uploadedFile);
        
        const imageResponse = await fetch('api/upload_image.php', {
          method: 'POST',
          credentials: 'same-origin',
          body: imageFormData
        });
        
        const imageResult = await imageResponse.json();
        
        if (!imageResult.success) {
          throw new Error(imageResult.message || 'Failed to upload image');
        }
        
        // Then create product with image URL
        const productData = {
          name: productName,
          category: productCategory,
          rekomendasi: selectedRekomendasi ? 1 : 0,
          edukasi: selectedEdukasi ? 1 : 0,
          price: parseFloat(productPrice),
          stock_status: productStock,
          image_url: imageResult.image_url
        };
        
        const productResponse = await fetch('api/products.php', {
          method: 'POST',
          credentials: 'same-origin',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(productData)
        });
        
        const productResult = await productResponse.json();
        
        if (!productResult.success) {
          throw new Error(productResult.message || 'Failed to add product');
        }
        
        // Add product to grid dynamically
        addProductToGrid(productResult.product);
        
        // Show success message
        Swal.fire({
          title: 'Success!',
          text: 'Product has been added to database successfully',
          icon: 'success',
          confirmButtonText: 'OK'
        });
        
        // Close modal and reset form
        addProductModal.style.display = 'none';
        productForm.reset();
        uploadedImage = null;
        uploadedFile = null;
        selectedCategory = null;
        selectedRekomendasi = null;
        selectedEdukasi = null;
        
      } catch (error) {
        console.error('Error:', error);
        Swal.fire({
          title: 'Error!',
          text: 'Failed to add product: ' + error.message,
          icon: 'error',
          confirmButtonText: 'OK'
        });
      }
      
      // Reset image preview
      document.getElementById('imagePreview').style.display = 'none';
      document.getElementById('fileUploadContainer').style.display = 'block';
    });


    // Initialize filter functionality will be called after products load
  }

  // Setup filter buttons (GLOBAL SCOPE)
  function setupProductFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Toggle active class
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        
        // Filter products
        productCards.forEach(card => {
          const category = card.getAttribute('data-category');
          const rekomendasi = card.getAttribute('data-rekomendasi');
          const edukasi = card.getAttribute('data-edukasi');
          
          // Show all products
          if (filterValue === 'all') {
            card.style.display = 'block';
            return;
          }
          
          // Check if product matches filter
          const matches = category === filterValue || 
                        rekomendasi === filterValue || 
                        edukasi === filterValue;
          
          if (matches) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // Initialize product data on page load
  // Initialize everything when DOM is loaded
  document.addEventListener('DOMContentLoaded', () => {
    createProgressCircles();
    setupNavigation();
    setupLogout();
    loadReviewChart();
    loadAnalyticsCharts();
    setupProductManagement();
    loadProducts(); // Load products from database
  });
  
  // Helper functions for product display (GLOBAL SCOPE)
  function getCategoryName(category) {
    const categories = {
      'buket': 'Buket Bunga',
      'potong': 'Bunga Potong',
      'rangkaian': 'Rangkaian Bunga',
      'hias': 'Tanaman Hias'
    };
    return categories[category] || category;
  }

  function getRekomendasiName(rekomendasi) {
    const rekomendasiMap = {
      'pernikahan': 'Pernikahan',
      'ulangtahun': 'Ulang Tahun',
      'wisuda': 'Wisuda',
      'hariguru': 'Hari Guru',
      'hariibu': 'Hari Ibu',
      'valentine': 'Valentine',
      'pemakaman': 'Pemakaman',
      'keagamaan': 'Keagamaan',
      'harinasional': 'Hari Nasional'
    };
    return rekomendasiMap[rekomendasi] || rekomendasi;
  }

  function getEdukasiName(edukasi) {
    const edukasiMap = {
      'kesehatanmental': 'Kesehatan Mental',
      'aromaterapi': 'Aromaterapi',
      'kesehatanfisik': 'Kesehatan Fisik',
      'pengobatantradisional': 'Pengobatan Tradisional'
    };
    return edukasiMap[edukasi] || edukasi;
  }

  // Function to add product to grid (GLOBAL SCOPE)
  function addProductToGrid(product) {
    const formattedPrice = new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(product.price);
    
    const newProductCard = document.createElement('div');
    newProductCard.className = 'product-card';
    newProductCard.setAttribute('data-category', product.category);
    newProductCard.setAttribute('data-rekomendasi', product.rekomendasi || '');
    newProductCard.setAttribute('data-edukasi', product.edukasi || '');
    newProductCard.setAttribute('data-product-id', product.id);
    
    // Prepare category tags HTML
    let categoryTagsHTML = '';
    if (product.category) {
      categoryTagsHTML += `<span class="product-category-tag">${getCategoryName(product.category)}</span>`;
    }
    if (product.rekomendasi) {
      categoryTagsHTML += `<span class="product-category-tag">${getRekomendasiName(product.rekomendasi)}</span>`;
    }
    if (product.edukasi) {
      categoryTagsHTML += `<span class="product-category-tag">${getEdukasiName(product.edukasi)}</span>`;
    }
    
    // Determine stock class
    let stockClass = '';
    if (product.stock_status === 'In Stock') stockClass = 'in-stock';
    if (product.stock_status === 'Low Stock') stockClass = 'low-stock';
    if (product.stock_status === 'Out of Stock') stockClass = 'out-of-stock';
    
    newProductCard.innerHTML = `
      <div class="product-image">
        <img src="${product.image_url}" alt="${product.name}">
      </div>
      <div class="product-info">
        <div class="product-name">${product.name}</div>
        <div class="product-categories">
          ${categoryTagsHTML}
        </div>
        <div class="product-footer">
          <div class="product-price">${formattedPrice}</div>
          <div class="product-stock ${stockClass}">${product.stock_status}</div>
        </div>
      </div>
    `;
    
    // Add to products grid
    const productsGrid = document.getElementById('productsGrid');
    if (productsGrid) {
      productsGrid.prepend(newProductCard);
    } else {
      console.error('productsGrid not found when adding product');
    }
  }
  
  // Load products from API
  async function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) {
      console.error('productsGrid element not found');
      return;
    }
    
    console.log('Loading products from API...');
    
    try {
      // Load from database only
      const response = await fetch('api/products.php', {
        credentials: 'same-origin'
      });
      const data = await response.json();
      
      console.log('API Response:', data);
      
      // Clear existing products
      productsGrid.innerHTML = '';
      
      if (data.success && data.products) {
        console.log('Loading', data.products.length, 'products');
        // Add each product to grid
        data.products.forEach(product => {
          addProductToGrid(product);
        });
      } else {
        console.warn('No products found or API error');
      }
      
      // Setup filters after loading products
      setupProductFilters();
      
    } catch (error) {
      console.error('Error loading products:', error);
      // Show error message
      productsGrid.innerHTML = '<p style="text-align: center; color: #999;">Gagal memuat produk dari database.</p>';
    }
  }


// ====== DELETE PRODUCTS FUNCTIONALITY ======
function setupDeleteProducts() {
  const deleteBtn = document.getElementById('deleteProductsBtn');
  if (!deleteBtn) return;
  
  let deleteMode = false;
  let selectedProducts = new Set();
  
  deleteBtn.addEventListener('click', function() {
    if (!deleteMode) {
      // Masuk mode seleksi
      deleteMode = true;
      this.innerHTML = '<i class="fas fa-check"></i> Confirm Delete';
      this.style.backgroundColor = '#ff6b6b';
      
      // Aktifkan mode seleksi pada semua product cards
      const productCards = document.querySelectorAll('.product-card');
      productCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.classList.add('delete-selectable');
        
        // Tambahkan event listener untuk seleksi
        card.addEventListener('click', handleProductSelection);
      });
      
      Swal.fire({
        title: 'Selection Mode Active',
        text: 'Click on products to select them for deletion. Click "Confirm Delete" when done.',
        icon: 'info',
        confirmButtonColor: 'var(--color-4)',
        confirmButtonText: 'OK'
      });
      
    } else {
      // Konfirmasi dan hapus produk terpilih
      if (selectedProducts.size === 0) {
        Swal.fire({
          title: 'No Products Selected',
          text: 'Please select products to delete first.',
          icon: 'warning',
          confirmButtonColor: 'var(--color-4)'
        });
        return;
      }
      
      Swal.fire({
        title: `Delete ${selectedProducts.size} Product(s)?`,
        text: 'This action cannot be undone!',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ff6b6b',
        cancelButtonColor: 'var(--color-1)',
        confirmButtonText: `Yes, delete ${selectedProducts.size} product(s)!`,
        cancelButtonText: 'Cancel'
      }).then((result) => {
        if (result.isConfirmed) {
          // Delete products from database via API
          const deletePromises = Array.from(selectedProducts).map(productId => {
            return fetch(`api/products.php?id=${productId}`, {
              method: 'DELETE',
              credentials: 'same-origin'
            });
          });
          
          Promise.all(deletePromises)
            .then(responses => Promise.all(responses.map(r => r.json())))
            .then(results => {
              // Remove deleted products from DOM
              selectedProducts.forEach(productId => {
                const product = document.querySelector(`[data-product-id="${productId}"]`);
                if (product) product.remove();
              });
              
              // Reset mode
              resetDeleteMode();
              
              Swal.fire({
                title: 'Deleted!',
                text: `${selectedProducts.size} product(s) have been deleted from database.`,
                icon: 'success',
                confirmButtonColor: 'var(--color-4)'
              });
              
              // Reset
              selectedProducts.clear();
              deleteMode = false;
              deleteBtn.innerHTML = '<i class="fas fa-trash"></i> Delete Products';
              deleteBtn.style.backgroundColor = '';
            })
            .catch(error => {
              console.error('Error deleting products:', error);
              Swal.fire({
                title: 'Error!',
                text: 'Failed to delete products from database.',
                icon: 'error',
                confirmButtonColor: 'var(--color-4)'
              });
            });
        }
      });
    }
  });
  
  function handleProductSelection(e) {
    if (!deleteMode) return;
    
    const card = e.currentTarget;
    const productId = card.getAttribute('data-product-id') || Math.random().toString(36);
    
    if (!card.hasAttribute('data-product-id')) {
      card.setAttribute('data-product-id', productId);
    }
    
    if (selectedProducts.has(productId)) {
      // Unselect
      selectedProducts.delete(productId);
      card.classList.remove('selected-for-delete');
      card.style.border = '';
      card.style.boxShadow = '';
    } else {
      // Select
      selectedProducts.add(productId);
      card.classList.add('selected-for-delete');
      card.style.border = '3px solid #ff6b6b';
      card.style.boxShadow = '0 0 10px rgba(255, 107, 107, 0.5)';
    }
    
    // Update tombol jika ada produk terpilih
    const deleteBtn = document.getElementById('deleteProductsBtn');
    if (selectedProducts.size > 0) {
      deleteBtn.innerHTML = `<i class="fas fa-check"></i> Delete ${selectedProducts.size} Selected`;
    } else {
      deleteBtn.innerHTML = '<i class="fas fa-check"></i> Confirm Delete';
    }
  }
  
  function resetDeleteMode() {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
      card.style.cursor = '';
      card.classList.remove('delete-selectable', 'selected-for-delete');
      card.style.border = '';
      card.style.boxShadow = '';
      card.removeEventListener('click', handleProductSelection);
    });
  }
  
  // Escape key untuk keluar dari delete mode
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && deleteMode) {
      resetDeleteMode();
      selectedProducts.clear();
      deleteMode = false;
      deleteBtn.innerHTML = '<i class="fas fa-trash"></i> Delete Products';
      deleteBtn.style.backgroundColor = '';
    }
  });
}

// Tambahkan ke initialization
document.addEventListener('DOMContentLoaded', function() {
  // ... kode lain yang sudah ada ...
  setupDeleteProducts();
});