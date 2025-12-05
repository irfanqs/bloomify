<?php
require_once 'config.php';

// Clear existing products
$pdo->exec("TRUNCATE TABLE products");
echo "Products table cleared.\n";

// Insert hardcoded products
$products = [
    ['Buket Mawar Romantis', 'buket', 1, 0, 250000, 300000, 'In Stock', 'image/buket-mawar-romantis (bloomify).jpg', 'Buket mawar merah romantis untuk momen spesial'],
    ['Bunga Lili Elegan', 'potong', 0, 0, 180000, null, 'In Stock', 'image/bunga-lili-elegan (bloomify).jpg', 'Bunga lili segar dan elegan'],
    ['Bunga Anggrek Bulan', 'hias', 1, 0, 320000, 350000, 'In Stock', 'image/bunga-anggrek-bulan-ungu (bloomify).jpg', 'Tanaman anggrek bulan ungu yang indah'],
    ['Rangkaian Bunga Segar', 'rangkaian', 0, 0, 420000, null, 'In Stock', 'image/rangkaian-bunga-segar (bloomify).jpg', 'Rangkaian bunga segar berbagai warna'],
    ['Buket Bunga Lembut Elegan', 'buket', 1, 0, 280000, 320000, 'In Stock', 'image/buket-bunga-cute-pink (bloomify).jpg', 'Buket bunga pink yang lembut dan elegan'],
    ['Bunga Matahari', 'potong', 0, 0, 150000, null, 'In Stock', 'image/bunga-matahari (bloomify).jpg', 'Bunga matahari segar yang ceria']
];

$stmt = $pdo->prepare("
    INSERT INTO products (name, category, rekomendasi, edukasi, price, original_price, stock_status, image_url, description, created_at, updated_at) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
");

$count = 0;
foreach ($products as $product) {
    $stmt->execute($product);
    $count++;
}

echo "Migration completed! $count products inserted.\n";

// Show products
$result = $pdo->query("SELECT id, name, category, price FROM products");
echo "\nInserted products:\n";
foreach ($result as $row) {
    echo "ID: {$row['id']} - {$row['name']} ({$row['category']}) - Rp " . number_format($row['price']) . "\n";
}
?>
