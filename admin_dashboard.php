<?php
// Admin Dashboard - Protected Page
// Hanya bisa diakses oleh user dengan user_type = 'admin'

require_once 'auth_functions.php';
start_secure_session();

// Check if user is logged in
if(!is_logged_in()) {
    header('Location: home_page.html');
    exit();
}

// Check if user is admin
if($_SESSION['user_type'] !== 'admin') {
    header('Location: home_page.html');
    exit();
}

// Get user data
$admin_name = $_SESSION['user_name'];
$admin_email = $_SESSION['user_email'];
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Admin Dashboard - Bloomify</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="admin_page.css">
  <style>
    /* Admin header user info */
    .admin-user-info {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 15px 20px;
      background: linear-gradient(135deg, #8b4789 0%, #a855a8 100%);
      color: white;
      border-radius: 8px;
      margin-bottom: 20px;
    }
    
    .admin-user-info i {
      font-size: 24px;
    }
    
    .admin-user-details {
      flex: 1;
    }
    
    .admin-user-name {
      font-weight: 600;
      font-size: 16px;
    }
    
    .admin-user-email {
      font-size: 12px;
      opacity: 0.9;
    }
    
    .admin-logout-btn {
      background: rgba(255,255,255,0.2);
      border: 1px solid rgba(255,255,255,0.3);
      color: white;
      padding: 8px 16px;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.3s;
    }
    
    .admin-logout-btn:hover {
      background: rgba(255,255,255,0.3);
      transform: translateY(-2px);
    }
    
    /* Protected page indicator */
    .protected-indicator {
      position: fixed;
      top: 10px;
      right: 10px;
      background: #28a745;
      color: white;
      padding: 5px 12px;
      border-radius: 20px;
      font-size: 12px;
      z-index: 9999;
      display: flex;
      align-items: center;
      gap: 5px;
    }
    
    .protected-indicator i {
      font-size: 10px;
    }
  </style>
</head>
<body>
  <!-- Protected Page Indicator -->
  <div class="protected-indicator">
    <i class="fas fa-shield-alt"></i>
    Admin Protected
  </div>

  <div class="container">
    <nav class="sidebar">
      <div class="logo">
        <span class="icon"><i class="fas fa-seedling"></i></span>
        <span class="text">Blo<span class="highlight">mmi</span>fy</span>
      </div>
      
      <!-- Admin User Info -->
      <div class="admin-user-info">
        <i class="fas fa-user-shield"></i>
        <div class="admin-user-details">
          <div class="admin-user-name"><?php echo htmlspecialchars($admin_name); ?></div>
          <div class="admin-user-email"><?php echo htmlspecialchars($admin_email); ?></div>
        </div>
      </div>
      
      <ul class="nav-links">
        <li class="nav-item active" data-page="dashboard">
          <span class="icon"><i class="fas fa-home"></i></span>Dashboard
        </li>
        <li class="nav-item" data-page="orders">
          <span class="icon"><i class="fas fa-shopping-cart"></i></span>Orders
        </li>
        <li class="nav-item" data-page="customers">
          <span class="icon"><i class="fas fa-users"></i></span>Customers
        </li>
        <li class="nav-item" data-page="products">
          <span class="icon"><i class="fas fa-box-open"></i></span>Products
        </li>
        <li class="nav-item" data-page="analytics">
          <span class="icon"><i class="fas fa-chart-bar"></i></span>Analytics
        </li>
      </ul>
      
      <div class="logout" id="logoutBtn">
        <span class="icon"><i class="fas fa-sign-out-alt"></i></span>
        <span class="logout-text">Logout</span>
      </div>
    </nav>

    <main class="main-content">
      <!-- Dashboard Page -->
      <div id="dashboard" class="page-content active">
        <header>
          <h1>Admin Dashboard</h1>
          <p style="color: #666; margin-top: 10px;">
            <i class="fas fa-info-circle"></i> 
            Selamat datang, <?php echo htmlspecialchars($admin_name); ?>! Ini adalah halaman admin yang ter-proteksi.
          </p>
        </header>

        <section class="stats-cards">
          <div class="card card-1">
            <h3>Total Orders</h3>
            <div class="stat-value">1,234</div>
            <div class="stat-change positive">+12% from last month</div>
          </div>
          
          <div class="card card-2">
            <h3>Total Customers</h3>
            <div class="stat-value">567</div>
            <div class="stat-change positive">+8% from last month</div>
          </div>
          
          <div class="card card-3">
            <h3>Total Products</h3>
            <div class="stat-value">89</div>
            <div class="stat-change neutral">No change</div>
          </div>
          
          <div class="card card-4">
            <h3>Revenue</h3>
            <div class="stat-value">Rp 45.6M</div>
            <div class="stat-change positive">+15% from last month</div>
          </div>
        </section>

        <section class="recent-orders">
          <h2>Recent Orders</h2>
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>#ORD-001</td>
                <td>John Doe</td>
                <td>Rose Bouquet</td>
                <td>Rp 350,000</td>
                <td><span class="status-badge status-completed">Completed</span></td>
                <td>2025-01-05</td>
              </tr>
              <tr>
                <td>#ORD-002</td>
                <td>Jane Smith</td>
                <td>Tulip Arrangement</td>
                <td>Rp 450,000</td>
                <td><span class="status-badge status-pending">Pending</span></td>
                <td>2025-01-05</td>
              </tr>
              <tr>
                <td>#ORD-003</td>
                <td>Bob Johnson</td>
                <td>Sunflower Bouquet</td>
                <td>Rp 275,000</td>
                <td><span class="status-badge status-processing">Processing</span></td>
                <td>2025-01-04</td>
              </tr>
            </tbody>
          </table>
        </section>
      </div>

      <!-- Orders Page -->
      <div id="orders" class="page-content">
        <header>
          <h1>Orders Management</h1>
        </header>
        <p style="padding: 20px; color: #666;">
          <i class="fas fa-construction"></i> Orders management page - Coming soon
        </p>
      </div>

      <!-- Customers Page -->
      <div id="customers" class="page-content">
        <header>
          <h1>Customers Management</h1>
        </header>
        <p style="padding: 20px; color: #666;">
          <i class="fas fa-construction"></i> Customers management page - Coming soon
        </p>
      </div>

      <!-- Products Page -->
      <div id="products" class="page-content">
        <header>
          <h1>Products Management</h1>
        </header>
        <p style="padding: 20px; color: #666;">
          <i class="fas fa-construction"></i> Products management page - Coming soon
        </p>
      </div>

      <!-- Analytics Page -->
      <div id="analytics" class="page-content">
        <header>
          <h1>Analytics</h1>
        </header>
        <p style="padding: 20px; color: #666;">
          <i class="fas fa-construction"></i> Analytics page - Coming soon
        </p>
      </div>
    </main>
  </div>

  <script src="admin_page.js"></script>
  <script>
    // Logout functionality
    document.getElementById('logoutBtn').addEventListener('click', async function() {
      if(confirm('Are you sure you want to logout?')) {
        try {
          const formData = new FormData();
          formData.append('action', 'logout');
          
          const response = await fetch('api/auth.php', {
            method: 'POST',
            body: formData
          });
          
          const data = await response.json();
          
          if(data.success) {
            window.location.href = 'home_page.html';
          }
        } catch(error) {
          console.error('Logout error:', error);
          // Fallback to logout.php
          window.location.href = 'logout.php';
        }
      }
    });
  </script>
  
  <style>
    /* Additional styles for dashboard */
    .stats-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin: 30px 0;
    }
    
    .card {
      background: white;
      padding: 25px;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    
    .card h3 {
      color: #666;
      font-size: 14px;
      margin-bottom: 10px;
      font-weight: 500;
    }
    
    .stat-value {
      font-size: 32px;
      font-weight: 700;
      color: #333;
      margin: 10px 0;
    }
    
    .stat-change {
      font-size: 12px;
      padding: 4px 8px;
      border-radius: 4px;
      display: inline-block;
    }
    
    .stat-change.positive {
      background: #d4edda;
      color: #28a745;
    }
    
    .stat-change.negative {
      background: #f8d7da;
      color: #dc3545;
    }
    
    .stat-change.neutral {
      background: #d1ecf1;
      color: #17a2b8;
    }
    
    .recent-orders {
      background: white;
      padding: 25px;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      margin-top: 20px;
    }
    
    .recent-orders h2 {
      margin-bottom: 20px;
      color: #333;
    }
    
    .recent-orders table {
      width: 100%;
      border-collapse: collapse;
    }
    
    .recent-orders th {
      background: #f8f9fa;
      padding: 12px;
      text-align: left;
      font-weight: 600;
      color: #666;
      border-bottom: 2px solid #dee2e6;
    }
    
    .recent-orders td {
      padding: 12px;
      border-bottom: 1px solid #dee2e6;
      color: #333;
    }
    
    .status-badge {
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 500;
    }
    
    .status-completed {
      background: #d4edda;
      color: #28a745;
    }
    
    .status-pending {
      background: #fff3cd;
      color: #ffc107;
    }
    
    .status-processing {
      background: #d1ecf1;
      color: #17a2b8;
    }
    
    .page-content {
      display: none;
    }
    
    .page-content.active {
      display: block;
    }
    
    header {
      margin-bottom: 20px;
    }
    
    header h1 {
      font-size: 28px;
      color: #333;
    }
  </style>
</body>
</html>
