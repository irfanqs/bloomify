<?php
// models/Cart.php

class Cart {
    private $conn;
    private $table = "shopping_cart";

    public function __construct($db) {
        $this->conn = $db;
    }

    public function addToCart($product_id, $user_session, $quantity = 1) {
        // Check if already in cart
        $check_query = "SELECT id, quantity FROM " . $this->table . " WHERE product_id = ? AND user_session = ?";
        $check_stmt = $this->conn->prepare($check_query);
        $check_stmt->bindParam(1, $product_id);
        $check_stmt->bindParam(2, $user_session);
        $check_stmt->execute();

        if ($check_stmt->rowCount() > 0) {
            // Update quantity
            $row = $check_stmt->fetch(PDO::FETCH_ASSOC);
            $new_quantity = $row['quantity'] + $quantity;
            
            $update_query = "UPDATE " . $this->table . " SET quantity = ? WHERE id = ?";
            $update_stmt = $this->conn->prepare($update_query);
            $update_stmt->bindParam(1, $new_quantity);
            $update_stmt->bindParam(2, $row['id']);
            return $update_stmt->execute();
        } else {
            // Add to cart
            $insert_query = "INSERT INTO " . $this->table . " (product_id, user_session, quantity) VALUES (?, ?, ?)";
            $insert_stmt = $this->conn->prepare($insert_query);
            $insert_stmt->bindParam(1, $product_id);
            $insert_stmt->bindParam(2, $user_session);
            $insert_stmt->bindParam(3, $quantity);
            return $insert_stmt->execute();
        }
    }

    public function getUserCart($user_session) {
        $query = "SELECT c.*, p.name, p.price, p.image_url FROM " . $this->table . " c
                  INNER JOIN aromatherapy_products p ON c.product_id = p.id
                  WHERE c.user_session = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $user_session);
        $stmt->execute();
        return $stmt;
    }

    public function getCartCount($user_session) {
        $query = "SELECT SUM(quantity) as total FROM " . $this->table . " WHERE user_session = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $user_session);
        $stmt->execute();
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        return $row['total'] ? $row['total'] : 0;
    }
}
?>