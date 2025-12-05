<?php
// models/Wishlist.php

class Wishlist {
    private $conn;
    private $table = "wishlist";

    public function __construct($db) {
        $this->conn = $db;
    }

    public function addToWishlist($product_id, $user_session) {
        // Check if already in wishlist
        $check_query = "SELECT id FROM " . $this->table . " WHERE product_id = ? AND user_session = ?";
        $check_stmt = $this->conn->prepare($check_query);
        $check_stmt->bindParam(1, $product_id);
        $check_stmt->bindParam(2, $user_session);
        $check_stmt->execute();

        if ($check_stmt->rowCount() > 0) {
            // Remove from wishlist
            $delete_query = "DELETE FROM " . $this->table . " WHERE product_id = ? AND user_session = ?";
            $delete_stmt = $this->conn->prepare($delete_query);
            $delete_stmt->bindParam(1, $product_id);
            $delete_stmt->bindParam(2, $user_session);
            return $delete_stmt->execute();
        } else {
            // Add to wishlist
            $insert_query = "INSERT INTO " . $this->table . " (product_id, user_session) VALUES (?, ?)";
            $insert_stmt = $this->conn->prepare($insert_query);
            $insert_stmt->bindParam(1, $product_id);
            $insert_stmt->bindParam(2, $user_session);
            return $insert_stmt->execute();
        }
    }

    public function isInWishlist($product_id, $user_session) {
        $query = "SELECT id FROM " . $this->table . " WHERE product_id = ? AND user_session = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $product_id);
        $stmt->bindParam(2, $user_session);
        $stmt->execute();
        return $stmt->rowCount() > 0;
    }

    public function getUserWishlist($user_session) {
        $query = "SELECT p.* FROM aromatherapy_products p 
                  INNER JOIN wishlist w ON p.id = w.product_id 
                  WHERE w.user_session = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $user_session);
        $stmt->execute();
        return $stmt;
    }
}
?>