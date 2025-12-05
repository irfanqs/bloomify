<?php
$host = "localhost";
$user = "root";
$pass = "";  // Coba kosong atau "root"
$db   = "bloomify_db";

echo "<h2>Test Database Connection</h2>";

// Test 1: Koneksi MySQL
$conn = mysqli_connect($host, $user, $pass);
if (!$conn) {
    die("<p style='color:red;'>❌ GAGAL koneksi MySQL: " . mysqli_connect_error() . "</p>");
}
echo "<p style='color:green;'>✅ MySQL Connected</p>";

// Test 2: Pilih database
if (!mysqli_select_db($conn, $db)) {
    die("<p style='color:red;'>❌ Database '$db' TIDAK ditemukan</p>");
}
echo "<p style='color:green;'>✅ Database '$db' ditemukan</p>";

// Test 3: Cek tabel
$tables = mysqli_query($conn, "SHOW TABLES LIKE 'contacts'");
if (mysqli_num_rows($tables) == 0) {
    die("<p style='color:red;'>❌ Tabel 'contacts' TIDAK ada</p>");
}
echo "<p style='color:green;'>✅ Tabel 'contacts' ditemukan</p>";

// Test 4: Insert data test
$test_sql = "INSERT INTO contacts (nama, email, subjek, isi) 
             VALUES ('Test', 'test@email.com', 'Test Subject', 'Test Message')";

if (mysqli_query($conn, $test_sql)) {
    echo "<p style='color:green;'>✅ Data test BERHASIL dimasukkan ke database</p>";
    
    // Tampilkan semua data
    $result = mysqli_query($conn, "SELECT * FROM contacts");
    echo "<h3>Data di tabel contacts:</h3>";
    echo "<table border='1' cellpadding='10'>";
    echo "<tr><th>ID</th><th>Nama</th><th>Email</th><th>Subjek</th><th>Tanggal</th></tr>";
    
    while($row = mysqli_fetch_assoc($result)) {
        echo "<tr>";
        echo "<td>{$row['id']}</td>";
        echo "<td>{$row['nama']}</td>";
        echo "<td>{$row['email']}</td>";
        echo "<td>{$row['subjek']}</td>";
        echo "<td>{$row['created_at']}</td>";
        echo "</tr>";
    }
    echo "</table>";
} else {
    echo "<p style='color:red;'>❌ GAGAL insert data: " . mysqli_error($conn) . "</p>";
}

mysqli_close($conn);
?>