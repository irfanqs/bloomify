<?php
// Checkout & Orders API
header('Content-Type: application/json');

require_once '../config.php';
require_once '../auth_functions.php';

start_secure_session();

$action = $_POST['action'] ?? $_GET['action'] ?? '';

switch($action) {
    case 'create_order':
        handleCreateOrder();
        break;
    case 'get_order':
        handleGetOrder();
        break;
    case 'get_user_orders':
        handleGetUserOrders();
        break;
    case 'update_order_status':
        handleUpdateOrderStatus();
        break;
    default:
        echo json_encode(['success' => false, 'message' => 'Invalid action']);
}

function generateOrderNumber() {
    // Format: ORD-YYYYMMDD-XXXXX
    $date = date('Ymd');
    $random = str_pad(rand(1, 99999), 5, '0', STR_PAD_LEFT);
    return "ORD-{$date}-{$random}";
}

function handleCreateOrder() {
    global $conn;
    
    try {
        // Get POST data - coba dari order_data dulu
        $rawData = $_POST['order_data'] ?? file_get_contents('php://input');
        $data = is_string($rawData) ? json_decode($rawData, true) : $rawData;
        
        if (!$data) {
            echo json_encode(['success' => false, 'message' => 'Data tidak valid']);
            return;
        }
        
        // Validate minimal required fields
        if(empty($data['customer_name']) || empty($data['customer_email']) || empty($data['items'])) {
            echo json_encode(['success' => false, 'message' => 'Data customer atau items tidak lengkap']);
            return;
        }
        
        // Validate items
        if(!is_array($data['items']) || count($data['items']) == 0) {
            echo json_encode(['success' => false, 'message' => 'Keranjang belanja kosong']);
            return;
        }
        
        // Start transaction
        $conn->begin_transaction();
        
        // Generate order number
        $order_number = generateOrderNumber();
        
        // Check if user is logged in
        $user_id = is_logged_in() ? $_SESSION['user_id'] : null;
        
        // Sanitize inputs
        $customer_name = sanitize_input($data['customer_name']);
        $customer_email = sanitize_input($data['customer_email']);
        $customer_phone = sanitize_input($data['customer_phone'] ?? '0');
        $shipping_address = sanitize_input($data['shipping_address'] ?? '-');
        $shipping_city = sanitize_input($data['shipping_city'] ?? 'Jakarta');
        $shipping_postal_code = sanitize_input($data['shipping_postal_code'] ?? '00000');
        $shipping_notes = sanitize_input($data['shipping_notes'] ?? '');
        
        // Calculate totals
        $subtotal = 0;
        foreach($data['items'] as $item) {
            $subtotal += floatval($item['price'] ?? 0) * intval($item['quantity'] ?? 0);
        }
        
        $shipping_cost = floatval($data['shipping_cost'] ?? 0);
        $total_amount = $subtotal + $shipping_cost;
        
        $payment_method = sanitize_input($data['payment_method'] ?? 'transfer');
        
        // Insert order (Note: orders table doesn't have user_id column)
        $stmt = $conn->prepare("
            INSERT INTO orders (
                order_number, customer_name, customer_email, customer_phone,
                shipping_address, shipping_city, shipping_postal_code,
                subtotal, shipping_cost, total_amount, payment_method, status, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', NOW())
        ");
        
        // Bind parameters: s=string, d=double
        // order_number(s), customer_name(s), customer_email(s), customer_phone(s),
        // shipping_address(s), shipping_city(s), shipping_postal_code(s),
        // subtotal(d), shipping_cost(d), total_amount(d), payment_method(s)
        $stmt->bind_param(
            "sssssssddds",
            $order_number, $customer_name, $customer_email, $customer_phone,
            $shipping_address, $shipping_city, $shipping_postal_code,
            $subtotal, $shipping_cost, $total_amount, $payment_method
        );
        
        if(!$stmt->execute()) {
            throw new Exception("Failed to create order");
        }
        
        $order_id = $conn->insert_id;
        
        // Insert order items
        $stmt = $conn->prepare("
            INSERT INTO order_items (order_id, product_name, product_price, quantity, item_total)
            VALUES (?, ?, ?, ?, ?)
        ");
        
        foreach($data['items'] as $item) {
            $product_name = sanitize_input($item['name'] ?? $item['product_name']);
            $quantity = intval($item['quantity'] ?? 1);
            $product_price = floatval($item['price'] ?? $item['unit_price']);
            $item_total = floatval($item['subtotal'] ?? ($quantity * $product_price));
            
            $stmt->bind_param(
                "isdid",
                $order_id, $product_name, $product_price, $quantity, $item_total
            );
            
            if(!$stmt->execute()) {
                throw new Exception("Failed to add order item: " . $product_name);
            }
        }
        
        // Insert initial status history
        $stmt = $conn->prepare("
            INSERT INTO order_status_history (order_id, status, notes, created_by)
            VALUES (?, 'pending', 'Order created', ?)
        ");
        $created_by = is_logged_in() ? $_SESSION['user_name'] : 'guest';
        $stmt->bind_param("is", $order_id, $created_by);
        $stmt->execute();
        
        // Commit transaction
        $conn->commit();
        
        echo json_encode([
            'success' => true,
            'message' => 'Pesanan berhasil dibuat!',
            'order_number' => $order_number,
            'order_id' => $order_id,
            'total_amount' => $total_amount
        ]);
        
    } catch(Exception $e) {
        // Rollback on error
        $conn->rollback();
        
        echo json_encode([
            'success' => false,
            'message' => 'Gagal membuat pesanan. Silakan coba lagi.',
            'error' => $e->getMessage()
        ]);
        error_log("Order creation error: " . $e->getMessage());
    }
}

function handleGetOrder() {
    global $conn;
    
    $order_number = sanitize_input($_GET['order_number'] ?? '');
    
    if(empty($order_number)) {
        echo json_encode(['success' => false, 'message' => 'Order number required']);
        return;
    }
    
    try {
        // Get order
        $stmt = $conn->prepare("
            SELECT o.*, 
                   GROUP_CONCAT(
                       CONCAT(oi.product_name, '|', oi.quantity, '|', oi.unit_price)
                       SEPARATOR ';;'
                   ) as items
            FROM orders o
            LEFT JOIN order_items oi ON o.id = oi.order_id
            WHERE o.order_number = ?
            GROUP BY o.id
        ");
        
        $stmt->bind_param("s", $order_number);
        $stmt->execute();
        $result = $stmt->get_result();
        
        if($result->num_rows > 0) {
            $order = $result->fetch_assoc();
            
            // Parse items
            $items = [];
            if(!empty($order['items'])) {
                $items_raw = explode(';;', $order['items']);
                foreach($items_raw as $item_str) {
                    list($name, $qty, $price) = explode('|', $item_str);
                    $items[] = [
                        'product_name' => $name,
                        'quantity' => intval($qty),
                        'unit_price' => floatval($price)
                    ];
                }
            }
            $order['items'] = $items;
            
            echo json_encode([
                'success' => true,
                'order' => $order
            ]);
        } else {
            echo json_encode([
                'success' => false,
                'message' => 'Order tidak ditemukan'
            ]);
        }
        
    } catch(Exception $e) {
        echo json_encode([
            'success' => false,
            'message' => 'Terjadi kesalahan'
        ]);
        error_log("Get order error: " . $e->getMessage());
    }
}

function handleGetUserOrders() {
    global $conn;
    
    if(!is_logged_in()) {
        echo json_encode(['success' => false, 'message' => 'Please login first']);
        return;
    }
    
    $user_id = $_SESSION['user_id'];
    
    try {
        $stmt = $conn->prepare("
            SELECT id, order_number, total_amount, order_status, payment_status, created_at
            FROM orders
            WHERE user_id = ?
            ORDER BY created_at DESC
            LIMIT 50
        ");
        
        $stmt->bind_param("i", $user_id);
        $stmt->execute();
        $result = $stmt->get_result();
        
        $orders = [];
        while($row = $result->fetch_assoc()) {
            $orders[] = $row;
        }
        
        echo json_encode([
            'success' => true,
            'orders' => $orders
        ]);
        
    } catch(Exception $e) {
        echo json_encode([
            'success' => false,
            'message' => 'Terjadi kesalahan'
        ]);
        error_log("Get user orders error: " . $e->getMessage());
    }
}

function handleUpdateOrderStatus() {
    global $conn;
    
    // Only admin can update order status
    if(!is_logged_in() || $_SESSION['user_type'] !== 'admin') {
        echo json_encode(['success' => false, 'message' => 'Unauthorized']);
        return;
    }
    
    $order_id = intval($_POST['order_id'] ?? 0);
    $status = sanitize_input($_POST['status'] ?? '');
    $notes = sanitize_input($_POST['notes'] ?? '');
    
    if(empty($order_id) || empty($status)) {
        echo json_encode(['success' => false, 'message' => 'Order ID and status required']);
        return;
    }
    
    try {
        $conn->begin_transaction();
        
        // Update order status
        $stmt = $conn->prepare("UPDATE orders SET order_status = ? WHERE id = ?");
        $stmt->bind_param("si", $status, $order_id);
        $stmt->execute();
        
        // Insert status history
        $stmt = $conn->prepare("
            INSERT INTO order_status_history (order_id, status, notes, created_by)
            VALUES (?, ?, ?, ?)
        ");
        $created_by = $_SESSION['user_name'];
        $stmt->bind_param("isss", $order_id, $status, $notes, $created_by);
        $stmt->execute();
        
        $conn->commit();
        
        echo json_encode([
            'success' => true,
            'message' => 'Order status updated successfully'
        ]);
        
    } catch(Exception $e) {
        $conn->rollback();
        echo json_encode([
            'success' => false,
            'message' => 'Failed to update order status'
        ]);
        error_log("Update order status error: " . $e->getMessage());
    }
}
?>
