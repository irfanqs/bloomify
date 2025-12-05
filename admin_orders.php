<?php
@include 'config.php';
session_start();

// Simple authentication - bisa disesuaikan dengan sistem login yang ada
$isAdmin = isset($_SESSION['admin_name']) || (isset($_GET['key']) && $_GET['key'] === 'admin123');

if (!$isAdmin) {
    echo '<h1>Akses Ditolak</h1>';
    echo '<p>Silakan login sebagai admin untuk melihat halaman ini.</p>';
    echo '<a href="login_form.php">Login</a>';
    exit();
}

// Ambil semua pesanan
$query = "SELECT * FROM orders ORDER BY created_at DESC";
$result = mysqli_query($conn, $query);
$orders = mysqli_fetch_all($result, MYSQLI_ASSOC);

// Get total statistics
$totalOrders = count($orders);
$totalRevenue = 0;
$pendingOrders = 0;
$completedOrders = 0;

foreach ($orders as $order) {
    $totalRevenue += $order['total_amount'];
    if ($order['status'] === 'pending') $pendingOrders++;
    if ($order['status'] === 'completed') $completedOrders++;
}

// Update status jika ada request
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['update_status'])) {
    $orderId = mysqli_real_escape_string($conn, $_POST['order_id']);
    $newStatus = mysqli_real_escape_string($conn, $_POST['status']);
    
    $updateQuery = "UPDATE orders SET status = '$newStatus' WHERE id = $orderId";
    mysqli_query($conn, $updateQuery);
    
    header('Location: ' . $_SERVER['PHP_SELF']);
    exit();
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin - Kelola Pesanan | Bloomify</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Arial', sans-serif; }
        body { background: linear-gradient(135deg, #FFF5F7 0%, #FFE5EC 100%); min-height: 100vh; padding: 20px; }
        .container { max-width: 1400px; margin: 0 auto; }
        
        header { background: linear-gradient(135deg, #FF97B7, #E05780); color: white; padding: 30px; border-radius: 15px; margin-bottom: 30px; box-shadow: 0 5px 20px rgba(224, 87, 128, 0.3); }
        header h1 { font-size: 2rem; margin-bottom: 5px; }
        header p { opacity: 0.9; }
        
        .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-bottom: 30px; }
        .stat-card { background: white; padding: 25px; border-radius: 15px; box-shadow: 0 3px 15px rgba(0,0,0,0.1); }
        .stat-card h3 { color: #666; font-size: 0.9rem; margin-bottom: 10px; }
        .stat-card .value { font-size: 2rem; font-weight: bold; color: #E05780; }
        .stat-card .icon { float: right; font-size: 2.5rem; color: #FF97B7; opacity: 0.5; }
        
        .orders-section { background: white; padding: 30px; border-radius: 15px; box-shadow: 0 3px 15px rgba(0,0,0,0.1); }
        .orders-section h2 { margin-bottom: 20px; color: #333; }
        
        table { width: 100%; border-collapse: collapse; }
        th { background: #FADDE1; padding: 15px; text-align: left; font-weight: 600; color: #E05780; border-bottom: 2px solid #FF97B7; }
        td { padding: 15px; border-bottom: 1px solid #f0f0f0; }
        tr:hover { background: #FFF5F7; }
        
        .status-badge { padding: 6px 12px; border-radius: 20px; font-size: 0.85rem; font-weight: bold; display: inline-block; }
        .status-pending { background: #FFF3CD; color: #856404; }
        .status-processing { background: #D1ECF1; color: #0C5460; }
        .status-completed { background: #D4EDDA; color: #155724; }
        .status-cancelled { background: #F8D7DA; color: #721C24; }
        
        .btn { padding: 8px 15px; border: none; border-radius: 8px; cursor: pointer; text-decoration: none; display: inline-block; margin: 2px; font-size: 0.85rem; transition: all 0.3s; }
        .btn-view { background: #17A2B8; color: white; }
        .btn-view:hover { background: #138496; }
        .btn-update { background: #28A745; color: white; }
        .btn-update:hover { background: #218838; }
        
        select { padding: 8px; border: 2px solid #FADDE1; border-radius: 5px; cursor: pointer; }
        
        .empty-state { text-align: center; padding: 60px 20px; color: #999; }
        .empty-state i { font-size: 4rem; margin-bottom: 20px; opacity: 0.3; }
        
        .logout-btn { float: right; background: white; color: #E05780; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: 600; }
        .logout-btn:hover { background: #FFF5F7; }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <a href="admin_page.html" class="logout-btn"><i class="fas fa-arrow-left"></i> Kembali ke Dashboard</a>
            <h1><i class="fas fa-shopping-bag"></i> Kelola Pesanan</h1>
            <p>Kelola dan pantau semua pesanan pelanggan</p>
        </header>
        
        <div class="stats">
            <div class="stat-card">
                <i class="fas fa-shopping-cart icon"></i>
                <h3>Total Pesanan</h3>
                <div class="value"><?php echo $totalOrders; ?></div>
            </div>
            <div class="stat-card">
                <i class="fas fa-money-bill-wave icon"></i>
                <h3>Total Pendapatan</h3>
                <div class="value">Rp <?php echo number_format($totalRevenue, 0, ',', '.'); ?></div>
            </div>
            <div class="stat-card">
                <i class="fas fa-clock icon"></i>
                <h3>Pesanan Pending</h3>
                <div class="value"><?php echo $pendingOrders; ?></div>
            </div>
            <div class="stat-card">
                <i class="fas fa-check-circle icon"></i>
                <h3>Pesanan Selesai</h3>
                <div class="value"><?php echo $completedOrders; ?></div>
            </div>
        </div>
        
        <div class="orders-section">
            <h2><i class="fas fa-list"></i> Daftar Pesanan</h2>
            
            <?php if (count($orders) > 0): ?>
            <table>
                <thead>
                    <tr>
                        <th>No. Pesanan</th>
                        <th>Tanggal</th>
                        <th>Pelanggan</th>
                        <th>Telepon</th>
                        <th>Total</th>
                        <th>Pembayaran</th>
                        <th>Status</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach ($orders as $order): ?>
                    <tr>
                        <td><strong><?php echo htmlspecialchars($order['order_number']); ?></strong></td>
                        <td><?php echo date('d/m/Y H:i', strtotime($order['created_at'])); ?></td>
                        <td><?php echo htmlspecialchars($order['customer_name']); ?></td>
                        <td><?php echo htmlspecialchars($order['customer_phone']); ?></td>
                        <td><strong>Rp <?php echo number_format($order['total_amount'], 0, ',', '.'); ?></strong></td>
                        <td><?php echo htmlspecialchars($order['payment_method']); ?></td>
                        <td>
                            <span class="status-badge status-<?php echo $order['status']; ?>">
                                <?php echo ucfirst($order['status']); ?>
                            </span>
                        </td>
                        <td>
                            <a href="view_order.php?id=<?php echo $order['id']; ?>" class="btn btn-view" title="Lihat Detail">
                                <i class="fas fa-eye"></i>
                            </a>
                            <form method="POST" style="display: inline;">
                                <input type="hidden" name="order_id" value="<?php echo $order['id']; ?>">
                                <select name="status" onchange="this.form.submit()">
                                    <option value="">Ubah Status</option>
                                    <option value="pending" <?php echo $order['status'] === 'pending' ? 'selected' : ''; ?>>Pending</option>
                                    <option value="processing" <?php echo $order['status'] === 'processing' ? 'selected' : ''; ?>>Processing</option>
                                    <option value="completed" <?php echo $order['status'] === 'completed' ? 'selected' : ''; ?>>Completed</option>
                                    <option value="cancelled" <?php echo $order['status'] === 'cancelled' ? 'selected' : ''; ?>>Cancelled</option>
                                </select>
                                <input type="hidden" name="update_status" value="1">
                            </form>
                        </td>
                    </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
            <?php else: ?>
            <div class="empty-state">
                <i class="fas fa-inbox"></i>
                <h3>Belum Ada Pesanan</h3>
                <p>Pesanan dari pelanggan akan muncul di sini</p>
            </div>
            <?php endif; ?>
        </div>
    </div>
</body>
</html>
<?php mysqli_close($conn); ?>
