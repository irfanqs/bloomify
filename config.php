<?php

// MySQLi connection (for legacy code)
$conn = mysqli_connect('localhost','root','','user_db') or die('connection failed');

// PDO connection (for new APIs)
try {
    $pdo = new PDO('mysql:host=localhost;dbname=user_db;charset=utf8mb4', 'root', '', [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false
    ]);
} catch (PDOException $e) {
    die('Database connection failed: ' . $e->getMessage());
}

?>