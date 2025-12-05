<?php
// Include config.php
require_once 'config.php';

// Koneksi ke database
$conn = connectDatabase();

// Cek dan buat tabel jika belum ada
createTablesIfNotExists($conn);

// Login sederhana untuk admin
session_start();

// Cek login
if (!isset($_SESSION['admin_logged_in'])) {
    if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['login'])) {
        $password = $_POST['password'];
        if ($password === 'admin123') {
            $_SESSION['admin_logged_in'] = true;
        } else {
            $login_error = "Password salah!";
        }
    }
    
    // Tampilkan form login jika belum login
    if (!isset($_SESSION['admin_logged_in'])) {
        ?>
        <!DOCTYPE html>
        <html lang="id">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Admin Login - Bloomify</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; font-family: Arial, sans-serif; }
                body { background: #f5f5f5; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
                .login-container { background: white; padding: 40px; border-radius: 10px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); width: 100%; max-width: 400px; }
                h2 { text-align: center; color: #E05780; margin-bottom: 30px; }
                .form-group { margin-bottom: 20px; }
                label { display: block; margin-bottom: 5px; color: #333; }
                input[type="password"] { width: 100%; padding: 10px; border: 2px solid #FADDE1; border-radius: 5px; }
                button { background: #E05780; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; width: 100%; }
                .error { color: red; margin-top: 10px; text-align: center; }
                .info { text-align: center; margin-top: 20px; color: #666; font-size: 0.9rem; }
            </style>
        </head>
        <body>
            <div class="login-container">
                <h2>Admin Login</h2>
                <form method="POST">
                    <div class="form-group">
                        <label for="password">Password Admin:</label>
                        <input type="password" id="password" name="password" required placeholder="Masukkan password">
                    </div>
                    <button type="submit" name="login">Login</button>
                    <?php if (isset($login_error)): ?>
                    <div class="error"><?php echo $login_error; ?></div>
                    <?php endif; ?>
                    <div class="info">Password default: admin123</div>
                </form>
            </div>
        </body>
        </html>
        <?php
        exit();
    }
}

// Ambil semua pesan
$query = "SELECT * FROM contacts ORDER BY created_at DESC";
$result = mysqli_query($conn, $query);
$contacts = mysqli_fetch_all($result, MYSQLI_ASSOC);
$total_messages = count($contacts);

// Update status jika ada request
if (isset($_GET['mark_as_read']) && isset($_GET['id'])) {
    $id = mysqli_real_escape_string($conn, $_GET['id']);
    $update_query = "UPDATE contacts SET status = 'read' WHERE id = '$id'";
    mysqli_query($conn, $update_query);
    header("Location: admin_contact.php");
    exit();
}

// Delete message
if (isset($_GET['delete']) && isset($_GET['id'])) {
    $id = mysqli_real_escape_string($conn, $_GET['id']);
    $delete_query = "DELETE FROM contacts WHERE id = '$id'";
    mysqli_query($conn, $delete_query);
    header("Location: admin_contact.php");
    exit();
}
?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Panel - Bloomify</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; font-family: Arial, sans-serif; }
        body { background: #f5f5f5; }
        .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
        header { background: linear-gradient(135deg, #FF97B7, #E05780); color: white; padding: 30px; border-radius: 10px; margin-bottom: 30px; }
        .stats { display: flex; gap: 20px; margin-bottom: 30px; }
        .stat-card { background: white; padding: 20px; border-radius: 10px; flex: 1; box-shadow: 0 3px 10px rgba(0,0,0,0.1); }
        .stat-card h3 { color: #E05780; margin-bottom: 10px; }
        .message-card { background: white; border-radius: 10px; padding: 20px; margin-bottom: 20px; box-shadow: 0 3px 10px rgba(0,0,0,0.1); }
        .message-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; padding-bottom: 10px; border-bottom: 2px solid #f0f0f0; }
        .message-info { display: flex; gap: 15px; align-items: center; }
        .message-name { font-weight: bold; color: #333; }
        .message-email { color: #666; }
        .message-date { color: #999; font-size: 0.9rem; }
        .message-subject { color: #E05780; font-weight: bold; margin-bottom: 10px; }
        .message-content { color: #555; line-height: 1.6; }
        .status-badge { padding: 5px 10px; border-radius: 20px; font-size: 0.8rem; font-weight: bold; }
        .status-unread { background: #FFE6EE; color: #E05780; }
        .status-read { background: #E6F7FF; color: #007BFF; }
        .btn { padding: 8px 15px; border: none; border-radius: 5px; cursor: pointer; text-decoration: none; display: inline-block; margin-right: 5px; }
        .btn-read { background: #28a745; color: white; }
        .btn-delete { background: #dc3545; color: white; }
        .btn-back { background: #6c757d; color: white; margin-bottom: 20px; }
        .actions { display: flex; gap: 10px; margin-top: 15px; }
        .empty-state { text-align: center; padding: 50px; color: #666; }
        .logout { text-align: right; margin-bottom: 20px; }
        .logout a { color: #E05780; text-decoration: none; }
    </style>
</head>
<body>
    <div class="container">
        <div class="logout">
            <a href="?logout=1">Logout</a> | 
            <a href="contact.php">Kembali ke Contact</a>
        </div>
        
        <header>
            <h1>Admin Panel - Bloomify</h1>
            <p>Manajemen Pesan Kontak</p>
        </header>
        
        <div class="stats">
            <div class="stat-card">
                <h3>Total Pesan</h3>
                <p style="font-size: 2rem;"><?php echo $total_messages; ?></p>
            </div>
            <div class="stat-card">
                <h3>Belum Dibaca</h3>
                <?php 
                $unread_query = "SELECT COUNT(*) as unread FROM contacts WHERE status = 'unread'";
                $unread_result = mysqli_query($conn, $unread_query);
                $unread = mysqli_fetch_assoc($unread_result);
                ?>
                <p style="font-size: 2rem;"><?php echo $unread['unread']; ?></p>
            </div>
        </div>
        
        <?php if ($total_messages > 0): ?>
            <?php foreach ($contacts as $contact): ?>
            <div class="message-card">
                <div class="message-header">
                    <div class="message-info">
                        <div>
                            <div class="message-name"><?php echo htmlspecialchars($contact['name']); ?></div>
                            <div class="message-email"><?php echo htmlspecialchars($contact['email']); ?></div>
                        </div>
                    </div>
                    <div>
                        <span class="status-badge status-<?php echo $contact['status']; ?>">
                            <?php echo $contact['status']; ?>
                        </span>
                        <div class="message-date">
                            <?php echo date('d M Y H:i', strtotime($contact['created_at'])); ?>
                        </div>
                    </div>
                </div>
                
                <div class="message-subject"><?php echo htmlspecialchars($contact['subject']); ?></div>
                <div class="message-content"><?php echo nl2br(htmlspecialchars($contact['message'])); ?></div>
                
                <div class="actions">
                    <?php if ($contact['status'] == 'unread'): ?>
                    <a href="?mark_as_read=1&id=<?php echo $contact['id']; ?>" class="btn btn-read">
                        Tandai Sudah Dibaca
                    </a>
                    <?php endif; ?>
                    <a href="?delete=1&id=<?php echo $contact['id']; ?>" class="btn btn-delete" 
                       onclick="return confirm('Hapus pesan ini?')">
                        Hapus
                    </a>
                </div>
            </div>
            <?php endforeach; ?>
        <?php else: ?>
            <div class="empty-state">
                <h3>Belum ada pesan</h3>
                <p>Belum ada pesan dari pengunjung</p>
            </div>
        <?php endif; ?>
    </div>
    
    <script>
        // Auto refresh setiap 30 detik untuk update pesan baru
        setTimeout(function() {
            window.location.reload();
        }, 30000);
        
        // Logout
        if (window.location.search.includes('logout=1')) {
            if (confirm('Anda yakin ingin logout?')) {
                window.location.href = 'admin_contact.php';
            }
        }
    </script>
</body>
</html>

<?php
// Logout
if (isset($_GET['logout'])) {
    session_destroy();
    header("Location: admin_contact.php");
    exit();
}

mysqli_close($conn);
?>