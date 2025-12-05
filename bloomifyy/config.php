<?php
// CEK ISI FILE INI
$host = "localhost";
$user = "root";
$pass = "";          // Coba ganti jadi "root" untuk Laragon
$db   = "bloomify_db";

$conn = mysqli_connect($host, $user, $pass, $db);

// GANTI BARIS DI ATAS JADI INI UNTUK LARAGON:
// $conn = mysqli_connect("localhost", "root", "root", "bloomify_db");

if (!$conn) {
    echo "Error: " . mysqli_connect_error();
    // Untuk debugging, tampilkan semua:
    echo "<br>Host: $host<br>User: $user<br>Pass: $pass<br>DB: $db";
}

session_start();
?>