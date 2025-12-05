<?php
/**
 * Products API
 * Handles CRUD operations for products
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once '../config.php';

// Start session for admin authentication
session_start();

/**
 * Check if user is admin
 */
function isAdmin() {
    return isset($_SESSION['user_role']) && $_SESSION['user_role'] === 'admin';
}

/**
 * Sanitize input
 */
function sanitize_input($data) {
    return htmlspecialchars(strip_tags(trim($data)));
}

/**
 * Handle file upload
 */
function handleImageUpload($file) {
    $target_dir = "../image/products/";
    
    // Create directory if not exists
    if (!file_exists($target_dir)) {
        mkdir($target_dir, 0777, true);
    }
    
    $file_extension = strtolower(pathinfo($file["name"], PATHINFO_EXTENSION));
    $new_filename = uniqid('product_') . '.' . $file_extension;
    $target_file = $target_dir . $new_filename;
    
    // Check if image file is actual image
    $check = getimagesize($file["tmp_name"]);
    if($check === false) {
        return ['success' => false, 'message' => 'File is not an image'];
    }
    
    // Check file size (max 5MB)
    if ($file["size"] > 5000000) {
        return ['success' => false, 'message' => 'File is too large (max 5MB)'];
    }
    
    // Allow certain file formats
    $allowed_types = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
    if(!in_array($file_extension, $allowed_types)) {
        return ['success' => false, 'message' => 'Only JPG, JPEG, PNG, GIF & WEBP files are allowed'];
    }
    
    // Upload file
    if (move_uploaded_file($file["tmp_name"], $target_file)) {
        return ['success' => true, 'path' => 'image/products/' . $new_filename];
    } else {
        return ['success' => false, 'message' => 'Failed to upload file'];
    }
}

/**
 * Get all products or filter by category/rekomendasi/edukasi
 */
function getProducts($pdo) {
    try {
        $category = $_GET['category'] ?? null;
        $rekomendasi = $_GET['rekomendasi'] ?? null;
        $edukasi = $_GET['edukasi'] ?? null;
        $search = $_GET['search'] ?? null;
        
        $sql = "SELECT * FROM products WHERE 1=1";
        $params = [];
        
        if ($category) {
            $sql .= " AND category = :category";
            $params[':category'] = $category;
        }
        
        if ($rekomendasi) {
            $sql .= " AND rekomendasi = :rekomendasi";
            $params[':rekomendasi'] = $rekomendasi;
        }
        
        if ($edukasi) {
            $sql .= " AND edukasi = :edukasi";
            $params[':edukasi'] = $edukasi;
        }
        
        if ($search) {
            $sql .= " AND name LIKE :search";
            $params[':search'] = '%' . $search . '%';
        }
        
        $sql .= " ORDER BY created_at DESC";
        
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $products = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        echo json_encode([
            'success' => true,
            'products' => $products,
            'count' => count($products)
        ]);
        
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Database error: ' . $e->getMessage()
        ]);
    }
}

/**
 * Get single product by ID
 */
function getProductById($pdo, $id) {
    try {
        $stmt = $pdo->prepare("SELECT * FROM products WHERE id = :id");
        $stmt->execute([':id' => $id]);
        $product = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($product) {
            echo json_encode([
                'success' => true,
                'product' => $product
            ]);
        } else {
            http_response_code(404);
            echo json_encode([
                'success' => false,
                'message' => 'Product not found'
            ]);
        }
        
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Database error: ' . $e->getMessage()
        ]);
    }
}

/**
 * Create new product (Admin only)
 */
function createProduct($pdo) {
    // Check admin authentication
    if (!isAdmin()) {
        http_response_code(403);
        echo json_encode([
            'success' => false,
            'message' => 'Unauthorized. Admin access required.'
        ]);
        return;
    }
    
    try {
        // Get JSON data or form data
        $input = json_decode(file_get_contents('php://input'), true);
        
        // If JSON is empty, try form data
        if (empty($input)) {
            $input = $_POST;
        }
        
        $name = sanitize_input($input['name'] ?? '');
        $category = sanitize_input($input['category'] ?? '');
        $rekomendasi = !empty($input['rekomendasi']) ? sanitize_input($input['rekomendasi']) : null;
        $edukasi = !empty($input['edukasi']) ? sanitize_input($input['edukasi']) : null;
        $price = floatval($input['price'] ?? 0);
        $original_price = !empty($input['original_price']) ? floatval($input['original_price']) : null;
        $stock_status = sanitize_input($input['stock_status'] ?? 'In Stock');
        $image_url = sanitize_input($input['image_url'] ?? '');
        $description = sanitize_input($input['description'] ?? '');
        
        // Validate required fields
        if (empty($name) || empty($category) || $price <= 0 || empty($image_url)) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Missing required fields: name, category, price, and image_url are required'
            ]);
            return;
        }
        
        $sql = "INSERT INTO products (name, category, rekomendasi, edukasi, price, original_price, stock_status, image_url, description) 
                VALUES (:name, :category, :rekomendasi, :edukasi, :price, :original_price, :stock_status, :image_url, :description)";
        
        $stmt = $pdo->prepare($sql);
        $success = $stmt->execute([
            ':name' => $name,
            ':category' => $category,
            ':rekomendasi' => $rekomendasi,
            ':edukasi' => $edukasi,
            ':price' => $price,
            ':original_price' => $original_price,
            ':stock_status' => $stock_status,
            ':image_url' => $image_url,
            ':description' => $description
        ]);
        
        if ($success) {
            $product_id = $pdo->lastInsertId();
            
            // Get the created product
            $stmt = $pdo->prepare("SELECT * FROM products WHERE id = :id");
            $stmt->execute([':id' => $product_id]);
            $product = $stmt->fetch(PDO::FETCH_ASSOC);
            
            http_response_code(201);
            echo json_encode([
                'success' => true,
                'message' => 'Product created successfully',
                'product' => $product
            ]);
        } else {
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'message' => 'Failed to create product'
            ]);
        }
        
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Database error: ' . $e->getMessage()
        ]);
    }
}

/**
 * Update product (Admin only)
 */
function updateProduct($pdo, $id) {
    // Check admin authentication
    if (!isAdmin()) {
        http_response_code(403);
        echo json_encode([
            'success' => false,
            'message' => 'Unauthorized. Admin access required.'
        ]);
        return;
    }
    
    try {
        $input = json_decode(file_get_contents('php://input'), true);
        
        // Check if product exists
        $stmt = $pdo->prepare("SELECT id FROM products WHERE id = :id");
        $stmt->execute([':id' => $id]);
        if (!$stmt->fetch()) {
            http_response_code(404);
            echo json_encode([
                'success' => false,
                'message' => 'Product not found'
            ]);
            return;
        }
        
        $updates = [];
        $params = [':id' => $id];
        
        if (isset($input['name'])) {
            $updates[] = "name = :name";
            $params[':name'] = sanitize_input($input['name']);
        }
        
        if (isset($input['category'])) {
            $updates[] = "category = :category";
            $params[':category'] = sanitize_input($input['category']);
        }
        
        if (isset($input['rekomendasi'])) {
            $updates[] = "rekomendasi = :rekomendasi";
            $params[':rekomendasi'] = !empty($input['rekomendasi']) ? sanitize_input($input['rekomendasi']) : null;
        }
        
        if (isset($input['edukasi'])) {
            $updates[] = "edukasi = :edukasi";
            $params[':edukasi'] = !empty($input['edukasi']) ? sanitize_input($input['edukasi']) : null;
        }
        
        if (isset($input['price'])) {
            $updates[] = "price = :price";
            $params[':price'] = floatval($input['price']);
        }
        
        if (isset($input['original_price'])) {
            $updates[] = "original_price = :original_price";
            $params[':original_price'] = !empty($input['original_price']) ? floatval($input['original_price']) : null;
        }
        
        if (isset($input['stock_status'])) {
            $updates[] = "stock_status = :stock_status";
            $params[':stock_status'] = sanitize_input($input['stock_status']);
        }
        
        if (isset($input['image_url'])) {
            $updates[] = "image_url = :image_url";
            $params[':image_url'] = sanitize_input($input['image_url']);
        }
        
        if (isset($input['description'])) {
            $updates[] = "description = :description";
            $params[':description'] = sanitize_input($input['description']);
        }
        
        if (empty($updates)) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'No fields to update'
            ]);
            return;
        }
        
        $sql = "UPDATE products SET " . implode(', ', $updates) . " WHERE id = :id";
        $stmt = $pdo->prepare($sql);
        $success = $stmt->execute($params);
        
        if ($success) {
            // Get updated product
            $stmt = $pdo->prepare("SELECT * FROM products WHERE id = :id");
            $stmt->execute([':id' => $id]);
            $product = $stmt->fetch(PDO::FETCH_ASSOC);
            
            echo json_encode([
                'success' => true,
                'message' => 'Product updated successfully',
                'product' => $product
            ]);
        } else {
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'message' => 'Failed to update product'
            ]);
        }
        
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Database error: ' . $e->getMessage()
        ]);
    }
}

/**
 * Delete product (Admin only)
 */
function deleteProduct($pdo, $id) {
    // Check admin authentication
    if (!isAdmin()) {
        http_response_code(403);
        echo json_encode([
            'success' => false,
            'message' => 'Unauthorized. Admin access required.'
        ]);
        return;
    }
    
    try {
        // Check if product exists
        $stmt = $pdo->prepare("SELECT image_url FROM products WHERE id = :id");
        $stmt->execute([':id' => $id]);
        $product = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if (!$product) {
            http_response_code(404);
            echo json_encode([
                'success' => false,
                'message' => 'Product not found'
            ]);
            return;
        }
        
        // Delete product from database
        $stmt = $pdo->prepare("DELETE FROM products WHERE id = :id");
        $success = $stmt->execute([':id' => $id]);
        
        if ($success) {
            // Optionally delete image file
            if (!empty($product['image_url']) && strpos($product['image_url'], 'products/') !== false) {
                $image_path = '../' . $product['image_url'];
                if (file_exists($image_path)) {
                    @unlink($image_path);
                }
            }
            
            echo json_encode([
                'success' => true,
                'message' => 'Product deleted successfully'
            ]);
        } else {
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'message' => 'Failed to delete product'
            ]);
        }
        
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Database error: ' . $e->getMessage()
        ]);
    }
}

// Main request handler
try {
    $method = $_SERVER['REQUEST_METHOD'];
    $path = $_SERVER['PATH_INFO'] ?? '/';
    
    // Extract ID from path if exists (e.g., /products.php/123)
    $id = null;
    if (preg_match('/\/(\d+)$/', $path, $matches)) {
        $id = intval($matches[1]);
    }
    
    // Also check for id in query string
    if (!$id && isset($_GET['id'])) {
        $id = intval($_GET['id']);
    }
    
    switch ($method) {
        case 'GET':
            if ($id) {
                getProductById($pdo, $id);
            } else {
                getProducts($pdo);
            }
            break;
            
        case 'POST':
            createProduct($pdo);
            break;
            
        case 'PUT':
            if (!$id) {
                http_response_code(400);
                echo json_encode([
                    'success' => false,
                    'message' => 'Product ID is required for update'
                ]);
                break;
            }
            updateProduct($pdo, $id);
            break;
            
        case 'DELETE':
            if (!$id) {
                http_response_code(400);
                echo json_encode([
                    'success' => false,
                    'message' => 'Product ID is required for delete'
                ]);
                break;
            }
            deleteProduct($pdo, $id);
            break;
            
        default:
            http_response_code(405);
            echo json_encode([
                'success' => false,
                'message' => 'Method not allowed'
            ]);
    }
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Server error: ' . $e->getMessage()
    ]);
}
