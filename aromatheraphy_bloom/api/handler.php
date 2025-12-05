<?php
// api/handler.php
header('Content-Type: application/json');
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Include database and models
require_once '../config/database.php';
require_once '../models/Product.php';
require_once '../models/Wishlist.php';
require_once '../models/Cart.php';

// Initialize database
$database = new Database();
$db = $database->getConnection();

// Get action from request
$action = $_POST['action'] ?? $_GET['action'] ?? '';
$product_id = $_POST['product_id'] ?? $_GET['product_id'] ?? 0;

// Use session_id or create one
session_start();
$user_session = $_SESSION['user_session'] ?? session_id();

$response = ['success' => false, 'message' => ''];

switch($action) {
    case 'toggle_wishlist':
        if($product_id > 0) {
            $wishlist = new Wishlist($db);
            if($wishlist->addToWishlist($product_id, $user_session)) {
                $is_in_wishlist = $wishlist->isInWishlist($product_id, $user_session);
                $response = [
                    'success' => true,
                    'in_wishlist' => $is_in_wishlist,
                    'message' => $is_in_wishlist ? 'Ditambahkan ke wishlist' : 'Dihapus dari wishlist'
                ];
            } else {
                $response['message'] = 'Gagal memproses wishlist';
            }
        }
        break;

    case 'add_to_cart':
        if($product_id > 0) {
            $cart = new Cart($db);
            if($cart->addToCart($product_id, $user_session)) {
                $response = [
                    'success' => true,
                    'message' => 'Berhasil ditambahkan ke keranjang',
                    'cart_count' => $cart->getCartCount($user_session)
                ];
            } else {
                $response['message'] = 'Gagal menambahkan ke keranjang';
            }
        }
        break;

    case 'get_cart_count':
        $cart = new Cart($db);
        $response = [
            'success' => true,
            'cart_count' => $cart->getCartCount($user_session)
        ];
        break;

    default:
        $response['message'] = 'Action tidak valid';
}

echo json_encode($response);
?>