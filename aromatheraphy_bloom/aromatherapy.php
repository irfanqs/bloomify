<?php
// aromatherapy.php - FILE UTAMA
error_reporting(E_ALL);
ini_set('display_errors', 1);

session_start();
if(!isset($_SESSION['user_session'])) {
    $_SESSION['user_session'] = uniqid('user_', true);
}

// Include files
require_once 'config/database.php';
require_once 'models/Product.php';
require_once 'models/Wishlist.php';
require_once 'models/Cart.php';

// Initialize database
$database = new Database();
$db = $database->getConnection();

// Initialize models
$product = new Product($db);
$wishlist = new Wishlist($db);
$cart = new Cart($db);

// Get sort parameter
$sort_by = isset($_GET['sort']) ? $_GET['sort'] : 'name';

// Get products
$stmt = $product->getSortedProducts($sort_by);
$products_count = $product->countAromatherapyProducts();

// Get cart count
$cart_count = $cart->getCartCount($_SESSION['user_session']);
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Produk Aromaterapi - Bloomify</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --pink-light: #FADDE1;
            --pink-medium: #FFCAD4;
            --pink-dark: #FF97B7;
            --pink-darker: #FF7AA2;
            --pink-deep: #E05780;
            --white: #FFFFFF;
        }
        * { font-family: 'Poppins', sans-serif; margin: 0; padding: 0; box-sizing: border-box; }
        body { background: var(--white); color: #333; padding: 20px; }
        .container { max-width: 1200px; margin: 0 auto; }
        
        .header-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 15px 0;
            border-bottom: 2px solid var(--pink-light);
        }
        
        .btn-back {
            background: var(--pink-light);
            color: var(--pink-deep);
            border: 2px solid var(--pink-medium);
            padding: 8px 16px;
            border-radius: 25px;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 8px;
        }
        
        .cart-icon {
            position: relative;
            font-size: 1.5rem;
            color: var(--pink-deep);
            cursor: pointer;
        }
        
        .cart-count {
            position: absolute;
            top: -8px;
            right: -8px;
            background: var(--pink-deep);
            color: white;
            border-radius: 50%;
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.8rem;
            font-weight: bold;
        }
        
        .category-header {
            margin: 30px 0;
            text-align: center;
            padding: 30px;
            background: linear-gradient(135deg, var(--pink-light) 0%, var(--pink-medium) 100%);
            border-radius: 20px;
        }
        
        .category-header h2 {
            font-size: 2.5rem;
            color: var(--pink-deep);
            margin-bottom: 15px;
        }
        
        .products-filter {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 30px;
            padding: 0 10px;
        }
        
        .products-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 30px;
            padding: 0 10px;
        }
        
        .product-card {
            background: white;
            border-radius: 15px;
            overflow: hidden;
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
            transition: transform 0.3s ease;
        }
        
        .product-card:hover {
            transform: translateY(-5px);
        }
        
        .product-image {
            height: 200px;
            overflow: hidden;
        }
        
        .product-image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        
        .product-info {
            padding: 20px;
        }
        
        .product-name {
            font-size: 1.2rem;
            font-weight: 600;
            margin-bottom: 10px;
        }
        
        .product-price {
            font-size: 1.4rem;
            color: var(--pink-deep);
            font-weight: 700;
            margin: 10px 0;
        }
        
        .product-actions {
            display: flex;
            gap: 10px;
            margin-top: 15px;
        }
        
        .btn-add-to-cart, .btn-wishlist {
            flex: 1;
            padding: 10px;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            font-weight: 600;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            transition: all 0.3s;
        }
        
        .btn-add-to-cart {
            background: var(--pink-darker);
            color: white;
        }
        
        .btn-add-to-cart:hover {
            background: var(--pink-deep);
        }
        
        .btn-wishlist {
            background: #f0f0f0;
            color: #666;
            width: 50px;
        }
        
        .btn-wishlist.active {
            background: var(--pink-light);
            color: var(--pink-deep);
        }
        
        .btn-wishlist:hover {
            background: #e0e0e0;
        }
        
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--pink-deep);
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        }
        
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @media (max-width: 768px) {
            .products-grid {
                grid-template-columns: repeat(2, 1fr);
            }
        }
        
        @media (max-width: 576px) {
            .products-grid {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header-bar">
            <button class="btn-back" onclick="window.history.back()">
                <i class="fas fa-arrow-left"></i> Kembali
            </button>
            
            <div class="cart-icon" onclick="viewCart()">
                <i class="fas fa-shopping-cart"></i>
                <span class="cart-count" id="cartCount"><?php echo $cart_count; ?></span>
            </div>
        </div>

        <div class="category-header">
            <h2><i class="fas fa-spa"></i> Produk Aromaterapi</h2>
            <p>Jelajahi bunga-bunga dengan aroma terapi yang dapat membantu relaksasi, meningkatkan kualitas tidur, dan menenangkan pikiran.</p>
        </div>
        
        <div class="products-filter">
            <select id="sortBy" onchange="sortProducts()">
                <option value="name" <?php echo ($sort_by == 'name') ? 'selected' : ''; ?>>Urutkan: Nama A-Z</option>
                <option value="price-low" <?php echo ($sort_by == 'price-low') ? 'selected' : ''; ?>>Urutkan: Harga Terendah</option>
                <option value="price-high" <?php echo ($sort_by == 'price-high') ? 'selected' : ''; ?>>Urutkan: Harga Tertinggi</option>
            </select>
            
            <div class="products-count">Menampilkan <?php echo $products_count; ?> produk</div>
        </div>
        
        <div class="products-grid">
            <?php while($row = $stmt->fetch(PDO::FETCH_ASSOC)): 
                $benefits = json_decode($row['benefits'], true);
                $is_in_wishlist = $wishlist->isInWishlist($row['id'], $_SESSION['user_session']);
            ?>
            <div class="product-card">
                <div class="product-image">
                    <img src="<?php echo $row['image_url']; ?>" alt="<?php echo $row['name']; ?>">
                </div>
                <div class="product-info">
                    <h3 class="product-name"><?php echo $row['name']; ?></h3>
                    <p><?php echo $row['description']; ?></p>
                    
                    <div class="product-benefits">
                        <?php foreach($benefits as $benefit): ?>
                        <span style="display:inline-block; background:#f0f0f0; padding:3px 8px; margin:2px; border-radius:5px; font-size:0.8rem;">
                            <?php echo $benefit; ?>
                        </span>
                        <?php endforeach; ?>
                    </div>
                    
                    <div class="product-price">Rp <?php echo number_format($row['price'], 0, ',', '.'); ?></div>
                    
                    <div class="product-actions">
                        <button class="btn-add-to-cart" onclick="addToCart(<?php echo $row['id']; ?>)">
                            <i class="fas fa-cart-plus"></i> Tambah
                        </button>
                        <button class="btn-wishlist <?php echo $is_in_wishlist ? 'active' : ''; ?>" 
                                onclick="toggleWishlist(<?php echo $row['id']; ?>, this)">
                            <i class="fas fa-heart"></i>
                        </button>
                    </div>
                </div>
            </div>
            <?php endwhile; ?>
        </div>
    </div>

    <script>
        const sessionId = "<?php echo $_SESSION['user_session']; ?>";
        
        function showNotification(message, type = 'success') {
            const notification = document.createElement('div');
            notification.className = 'notification';
            notification.textContent = message;
            notification.style.background = type === 'success' ? '#E05780' : '#ff4444';
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.remove();
            }, 3000);
        }
        
        function updateCartCount() {
            fetch('api/handler.php?action=get_cart_count&session_id=' + sessionId)
                .then(response => response.json())
                .then(data => {
                    if(data.success) {
                        document.getElementById('cartCount').textContent = data.cart_count;
                    }
                });
        }
        
        function toggleWishlist(productId, button) {
            const formData = new FormData();
            formData.append('action', 'toggle_wishlist');
            formData.append('product_id', productId);
            formData.append('session_id', sessionId);
            
            fetch('api/handler.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if(data.success) {
                    button.classList.toggle('active', data.in_wishlist);
                    showNotification(data.message);
                }
            });
        }
        
        function addToCart(productId) {
            const formData = new FormData();
            formData.append('action', 'add_to_cart');
            formData.append('product_id', productId);
            formData.append('session_id', sessionId);
            
            fetch('api/handler.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if(data.success) {
                    showNotification(data.message);
                    updateCartCount();
                }
            });
        }
        
        function sortProducts() {
            const sortBy = document.getElementById('sortBy').value;
            window.location.href = '?sort=' + sortBy;
        }
        
        function viewCart() {
            showNotification('Fitur keranjang sedang dikembangkan!', 'info');
        }
        
        // Handle broken images
        document.addEventListener('DOMContentLoaded', function() {
            const images = document.querySelectorAll('img');
            images.forEach(img => {
                img.onerror = function() {
                    this.src = 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80';
                };
            });
        });
    </script>
</body>
</html>