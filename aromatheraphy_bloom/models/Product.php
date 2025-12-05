<?php
// models/Product.php

class Product {
    private $conn;
    private $table = "aromatherapy_products";

    public function __construct($db) {
        $this->conn = $db;
    }

    public function getAllAromatherapyProducts() {
        $query = "SELECT * FROM " . $this->table . " ORDER BY name ASC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

    public function getSortedProducts($sort_by = 'name') {
        if ($sort_by == 'price-low') {
            $query = "SELECT * FROM " . $this->table . " ORDER BY price ASC";
        } elseif ($sort_by == 'price-high') {
            $query = "SELECT * FROM " . $this->table . " ORDER BY price DESC";
        } else {
            $query = "SELECT * FROM " . $this->table . " ORDER BY name ASC";
        }
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

    public function countAromatherapyProducts() {
        $query = "SELECT COUNT(*) as total FROM " . $this->table;
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        return $row['total'];
    }

    public function getProductById($id) {
        $query = "SELECT * FROM " . $this->table . " WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $id);
        $stmt->execute();
        return $stmt;
    }
}
?>