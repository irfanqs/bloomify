<?php
// TEST KONEKSI DATABASE
$host = "localhost";
$user = "root";
$pass = "";
$db   = "bloomify_db";

// KONEKSI
$conn = mysqli_connect($host, $user, $pass, $db);

echo "<h1>Test Koneksi Database Bloomify</h1>";

if (!$conn) {
    echo "<p style='color:red;'>❌ GAGAL: " . mysqli_connect_error() . "</p>";
} else {
    echo "<p style='color:green;'>✅ BERHASIL terkoneksi ke MySQL</p>";
    
    // CEK DATABASE
    $result = mysqli_query($conn, "SHOW DATABASES LIKE 'bloomify_db'");
    if (mysqli_num_rows($result) > 0) {
        echo "<p style='color:green;'>✅ Database 'bloomify_db' ditemukan</p>";
        
        // CEK TABEL
        mysqli_select_db($conn, $db);
        $tables = mysqli_query($conn, "SHOW TABLES LIKE 'contacts'");
        if (mysqli_num_rows($tables) > 0) {
            echo "<p style='color:green;'>✅ Tabel 'contacts' ditemukan</p>";
            
            // CEK DATA
            $data = mysqli_query($conn, "SELECT COUNT(*) as total FROM contacts");
            $row = mysqli_fetch_assoc($data);
            echo "<p style='color:green;'>✅ Total data: " . $row['total'] . " pesan</p>";
            
            // TAMPILKAN DATA
            echo "<h3>Data dalam tabel contacts:</h3>";
            $query = mysqli_query($conn, "SELECT * FROM contacts");
            echo "<table border='1' cellpadding='10'>";
            echo "<tr><th>ID</th><th>Nama</th><th>Email</th><th>Subjek</th><th>Pesan</th><th>Tanggal</th></tr>";
            
            while ($row = mysqli_fetch_assoc($query)) {
                echo "<tr>";
                echo "<td>" . $row['id'] . "</td>";
                echo "<td>" . $row['nama'] . "</td>";
                echo "<td>" . $row['email'] . "</td>";
                echo "<td>" . $row['subjek'] . "</td>";
                echo "<td>" . substr($row['isi'], 0, 50) . "...</td>";
                echo "<td>" . $row['created_at'] . "</td>";
                echo "</tr>";
            }
            echo "</table>";
        } else {
            echo "<p style='color:red;'>❌ Tabel 'contacts' TIDAK ditemukan</p>";
        }
    } else {
        echo "<p style='color:red;'>❌ Database 'bloomify_db' TIDAK ditemukan</p>";
    }
    
    mysqli_close($conn);
}
?>