<?php
header('Content-Type: application/json');
@include 'config.php';

// Cek apakah request method adalah POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode([
        'success' => false,
        'message' => 'Invalid request method'
    ]);
    exit();
}

// Ambil data JSON dari request body
$json = file_get_contents('php://input');
$data = json_decode($json, true);

// Validasi data
if (!$data) {
    echo json_encode([
        'success' => false,
        'message' => 'Invalid JSON data'
    ]);
    exit();
}

// Extract data
$orderNumber = isset($data['orderNumber']) ? mysqli_real_escape_string($conn, $data['orderNumber']) : '';
$customerName = isset($data['customerName']) ? mysqli_real_escape_string($conn, $data['customerName']) : '';
$customerPhone = isset($data['customerPhone']) ? mysqli_real_escape_string($conn, $data['customerPhone']) : '';
$customerEmail = isset($data['customerEmail']) ? mysqli_real_escape_string($conn, $data['customerEmail']) : '';
$shippingAddress = isset($data['shippingAddress']) ? mysqli_real_escape_string($conn, $data['shippingAddress']) : '';
$shippingCity = isset($data['shippingCity']) ? mysqli_real_escape_string($conn, $data['shippingCity']) : '';
$shippingPostalCode = isset($data['shippingPostalCode']) ? mysqli_real_escape_string($conn, $data['shippingPostalCode']) : '';
$paymentMethod = isset($data['paymentMethod']) ? mysqli_real_escape_string($conn, $data['paymentMethod']) : '';
$subtotal = isset($data['subtotal']) ? floatval($data['subtotal']) : 0;
$shippingCost = isset($data['shippingCost']) ? floatval($data['shippingCost']) : 0;
$discount = isset($data['discount']) ? floatval($data['discount']) : 0;
$totalAmount = isset($data['totalAmount']) ? floatval($data['totalAmount']) : 0;
$items = isset($data['items']) ? $data['items'] : [];
$notes = isset($data['notes']) ? mysqli_real_escape_string($conn, $data['notes']) : '';

// Validasi field wajib
if (empty($orderNumber) || empty($customerName) || empty($customerPhone) || empty($paymentMethod)) {
    echo json_encode([
        'success' => false,
        'message' => 'Required fields are missing'
    ]);
    exit();
}

// Generate order number jika belum ada
if (empty($orderNumber)) {
    $orderNumber = 'BLM-' . date('Ymd') . '-' . str_pad(rand(1, 9999), 4, '0', STR_PAD_LEFT);
}

// Mulai transaction
mysqli_begin_transaction($conn);

try {
    // Insert ke tabel orders
    $insertOrder = "INSERT INTO orders (
        order_number, 
        customer_name, 
        customer_phone, 
        customer_email,
        shipping_address,
        shipping_city,
        shipping_postal_code,
        payment_method,
        subtotal,
        shipping_cost,
        discount,
        total_amount,
        notes,
        status,
        created_at
    ) VALUES (
        '$orderNumber',
        '$customerName',
        '$customerPhone',
        '$customerEmail',
        '$shippingAddress',
        '$shippingCity',
        '$shippingPostalCode',
        '$paymentMethod',
        $subtotal,
        $shippingCost,
        $discount,
        $totalAmount,
        '$notes',
        'pending',
        NOW()
    )";
    
    if (!mysqli_query($conn, $insertOrder)) {
        throw new Exception('Failed to insert order: ' . mysqli_error($conn));
    }
    
    $orderId = mysqli_insert_id($conn);
    
    // Insert order items jika tabel order_items ada
    // Cek apakah tabel order_items ada
    $checkTable = mysqli_query($conn, "SHOW TABLES LIKE 'order_items'");
    if (mysqli_num_rows($checkTable) > 0 && !empty($items)) {
        foreach ($items as $item) {
            $productName = mysqli_real_escape_string($conn, $item['name']);
            $productPrice = floatval($item['price']);
            $quantity = intval($item['quantity']);
            $itemTotal = $productPrice * $quantity;
            
            $insertItem = "INSERT INTO order_items (
                order_id,
                product_name,
                product_price,
                quantity,
                item_total
            ) VALUES (
                $orderId,
                '$productName',
                $productPrice,
                $quantity,
                $itemTotal
            )";
            
            if (!mysqli_query($conn, $insertItem)) {
                throw new Exception('Failed to insert order item: ' . mysqli_error($conn));
            }
        }
    }
    
    // Commit transaction
    mysqli_commit($conn);
    
    // Berhasil
    echo json_encode([
        'success' => true,
        'message' => 'Order saved successfully',
        'data' => [
            'orderId' => $orderId,
            'orderNumber' => $orderNumber,
            'totalAmount' => $totalAmount
        ]
    ]);
    
} catch (Exception $e) {
    // Rollback jika ada error
    mysqli_rollback($conn);
    
    echo json_encode([
        'success' => false,
        'message' => 'Error saving order: ' . $e->getMessage()
    ]);
}

// Tutup koneksi
mysqli_close($conn);
?>
