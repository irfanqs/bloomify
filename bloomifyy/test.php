<?php
echo "<h1>TEST FOLDER BLOOMIFY</h1>";
echo "Lokasi folder: " . __DIR__ . "<br>";
echo "URL: http://" . $_SERVER['HTTP_HOST'] . $_SERVER['REQUEST_URI'] . "<br>";

// Test MySQL LARAGON
$conn1 = mysqli_connect("localhost", "root", "root");
echo "Test 1 (root/root): " . ($conn1 ? "✅ OK" : "❌ FAIL") . "<br>";

// Test MySQL XAMPP  
$conn2 = mysqli_connect("localhost", "root", "");
echo "Test 2 (root/kosong): " . ($conn2 ? "✅ OK" : "❌ FAIL") . "<br>";

// Test database
if($conn1){
    if(mysqli_select_db($conn1, "bloomify_db")){
        echo "Database bloomify_db: ✅ ADA<br>";
    } else {
        echo "Database bloomify_db: ❌ TIDAK ADA<br>";
    }
}
?>