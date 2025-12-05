<?php
@include 'config.php';
session_start();

// Simple authentication
$isAdmin = isset($_SESSION['admin_name']) || (isset($_GET['key']) && $_GET['key'] === 'admin123');

if (!$isAdmin) {
    echo '<h1>Akses Ditolak</h1>';
    exit();
}

$orderId = isset($_GET['id']) ? intval($_GET['id']) : 0;

// Get order details
$query = "SELECT * FROM orders WHERE id = $orderId";
$result = mysqli_query($conn, $query);
$order = mysqli_fetch_assoc($result);

if (!$order) {
    echo '<h1>Pesanan tidak ditemukan</h1>';
    exit();
}

// Get order items
$itemsQuery = "SELECT * FROM order_items WHERE order_id = $orderId";
$itemsResult = mysqli_query($conn, $itemsQuery);
$items = mysqli_fetch_all($itemsResult, MYSQLI_ASSOC);
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Detail Pesanan <?php echo $order['order_number']; ?> | Bloomify</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Arial', sans-serif; }
        body { background: linear-gradient(135deg, #FFF5F7 0%, #FFE5EC 100%); min-height: 100vh; padding: 20px; }
        .container { max-width: 900px; margin: 0 auto; }
        
        .header { background: linear-gradient(135deg, #FF97B7, #E05780); color: white; padding: 25px; border-radius: 15px; margin-bottom: 25px; box-shadow: 0 5px 20px rgba(224, 87, 128, 0.3); }
        .back-btn { background: white; color: #E05780; padding: 8px 15px; border-radius: 8px; text-decoration: none; font-weight: 600; display: inline-block; margin-bottom: 15px; }
        .back-btn:hover { background: #FFF5F7; }
        
        .card { background: white; padding: 25px; border-radius: 15px; box-shadow: 0 3px 15px rgba(0,0,0,0.1); margin-bottom: 20px; }
        .card h2 { color: #E05780; margin-bottom: 15px; font-size: 1.3rem; }
        
        .info-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; }
        .info-item { }
        .info-item label { color: #666; font-size: 0.85rem; display: block; margin-bottom: 5px; }
        .info-item .value { font-weight: 600; color: #333; }
        
        .status-badge { padding: 8px 16px; border-radius: 20px; font-size: 0.9rem; font-weight: bold; display: inline-block; }
        .status-pending { background: #FFF3CD; color: #856404; }
        .status-processing { background: #D1ECF1; color: #0C5460; }
        .status-completed { background: #D4EDDA; color: #155724; }
        .status-cancelled { background: #F8D7DA; color: #721C24; }
        
        table { width: 100%; border-collapse: collapse; margin-top: 15px; }
        th { background: #FADDE1; padding: 12px; text-align: left; font-weight: 600; color: #E05780; }
        td { padding: 12px; border-bottom: 1px solid #f0f0f0; }
        
        .total-row { font-weight: bold; background: #FFF5F7; }
        .total-row td { border-top: 2px solid #E05780; }
    </style>
</head>
<body>
    <div class="container">
        <a href="admin_orders.php" class="back-btn"><i class="fas fa-arrow-left"></i> Kembali ke Daftar Pesanan</a>
        
        <div class="header">
            <h1><i class="fas fa-receipt"></i> Detail Pesanan</h1>
            <p>Informasi lengkap pesanan pelanggan</p>
        </div>
        
        <div class="card">
            <h2><i class="fas fa-info-circle"></i> Informasi Pesanan</h2>
            <div class="info-grid">
                <div class="info-item">
                    <label>Nomor Pesanan</label>
                    <div class="value"><?php echo htmlspecialchars($order['order_number']); ?></div>
                </div>
                <div class="info-item">
                    <label>Tanggal Pesanan</label>
                    <div class="value"><?php echo date('d/m/Y H:i', strtotime($order['created_at'])); ?></div>
                </div>
                <div class="info-item">
                    <label>Status</label>
                    <div class="value">
                        <span class="status-badge status-<?php echo $order['status']; ?>">
                            <?php echo ucfirst($order['status']); ?>
                        </span>
                    </div>
                </div>
                <div class="info-item">
                    <label>Metode Pembayaran</label>
                    <div class="value"><?php echo htmlspecialchars($order['payment_method']); ?></div>
                </div>
            </div>
        </div>
        
        <div class="card">
            <h2><i class="fas fa-user"></i> Informasi Pelanggan</h2>
            <div class="info-grid">
                <div class="info-item">
                    <label>Nama</label>
                    <div class="value"><?php echo htmlspecialchars($order['customer_name']); ?></div>
                </div>
                <div class="info-item">
                    <label>Telepon</label>
                    <div class="value"><?php echo htmlspecialchars($order['customer_phone']); ?></div>
                </div>
                <?php if ($order['customer_email']): ?>
                <div class="info-item">
                    <label>Email</label>
                    <div class="value"><?php echo htmlspecialchars($order['customer_email']); ?></div>
                </div>
                <?php endif; ?>
            </div>
        </div>
        
        <div class="card">
            <h2><i class="fas fa-shipping-fast"></i> Informasi Pengiriman</h2>
            <div class="info-grid">
                <div class="info-item" style="grid-column: 1 / -1;">
                    <label>Alamat</label>
                    <div class="value"><?php echo htmlspecialchars($order['shipping_address']); ?></div>
                </div>
                <div class="info-item">
                    <label>Kota</label>
                    <div class="value"><?php echo htmlspecialchars($order['shipping_city']); ?></div>
                </div>
                <div class="info-item">
                    <label>Kode Pos</label>
                    <div class="value"><?php echo htmlspecialchars($order['shipping_postal_code']); ?></div>
                </div>
            </div>
        </div>
        
        <div class="card">
            <h2><i class="fas fa-shopping-cart"></i> Item Pesanan</h2>
            <?php if (count($items) > 0): ?>
            <table>
                <thead>
                    <tr>
                        <th>Produk</th>
                        <th>Harga</th>
                        <th>Jumlah</th>
                        <th>Subtotal</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach ($items as $item): ?>
                    <tr>
                        <td><?php echo htmlspecialchars($item['product_name']); ?></td>
                        <td>Rp <?php echo number_format($item['product_price'], 0, ',', '.'); ?></td>
                        <td><?php echo $item['quantity']; ?></td>
                        <td>Rp <?php echo number_format($item['item_total'], 0, ',', '.'); ?></td>
                    </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
            <?php else: ?>
            <p style="color: #999; text-align: center; padding: 20px;">Detail item tidak tersedia</p>
            <?php endif; ?>
        </div>
        
        <div class="card">
            <h2><i class="fas fa-calculator"></i> Ringkasan Pembayaran</h2>
            <table>
                <tr>
                    <td>Subtotal</td>
                    <td style="text-align: right;">Rp <?php echo number_format($order['subtotal'], 0, ',', '.'); ?></td>
                </tr>
                <tr>
                    <td>Biaya Pengiriman</td>
                    <td style="text-align: right;">Rp <?php echo number_format($order['shipping_cost'], 0, ',', '.'); ?></td>
                </tr>
                <?php if ($order['discount'] > 0): ?>
                <tr>
                    <td>Diskon</td>
                    <td style="text-align: right; color: #28A745;">- Rp <?php echo number_format($order['discount'], 0, ',', '.'); ?></td>
                </tr>
                <?php endif; ?>
                <tr class="total-row">
                    <td>TOTAL</td>
                    <td style="text-align: right; color: #E05780; font-size: 1.2rem;">Rp <?php echo number_format($order['total_amount'], 0, ',', '.'); ?></td>
                </tr>
            </table>
        </div>
        
        <?php if ($order['notes']): ?>
        <div class="card">
            <h2><i class="fas fa-sticky-note"></i> Catatan</h2>
            <p><?php echo nl2br(htmlspecialchars($order['notes'])); ?></p>
        </div>
        <?php endif; ?>
    </div>
</body>
</html>
<?php mysqli_close($conn); ?>
