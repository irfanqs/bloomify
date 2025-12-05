
<?php
// DEBUG - TAMPILKAN SEMUA ERROR
error_reporting(E_ALL);
ini_set('display_errors', 1);

include 'config.php';

// CEK KONEKSI
echo "<div style='background:#f0f0f0; padding:10px; margin:10px;'>";
if ($conn) {
    echo "✅ Database TERHUBUNG<br>";
    
    // CEK TABEL
    $result = mysqli_query($conn, "SHOW TABLES LIKE 'contacts'");
    if(mysqli_num_rows($result) > 0) {
        echo "✅ Tabel 'contacts' ADA<br>";
    } else {
        echo "❌ Tabel 'contacts' TIDAK ADA<br>";
    }
} else {
    echo "❌ Database TIDAK terhubung<br>";
}
echo "</div>";

// ... sisa kode yang sudah ada ...



// Include config.php
require_once 'config.php';

// Koneksi ke database
$conn = connectDatabase();

// Cek dan buat tabel jika belum ada
createTablesIfNotExists($conn);

// ... (kode selanjutnya sama seperti sebelumnya) ...

require_once 'config.php';

// Inisialisasi variabel
$name = $email = $subject = $message = '';
$error = '';
$success = '';

// PROSES FORM KONTAK
if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($_POST['submit_contact'])) {
    // Ambil dan sanitasi data
    $name = clean_input($_POST['name']);
    $email = clean_input($_POST['email']);
    $subject = clean_input($_POST['subject']);
    $message = clean_input($_POST['message']);
    
    // Validasi
    if (empty($name) || empty($email) || empty($subject) || empty($message)) {
        $error = "Semua field harus diisi!";
    } elseif (!validate_email($email)) {
        $error = "Format email tidak valid!";
    } else {
        // Simpan ke database
        $sql = "INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)";
        
        if ($stmt = mysqli_prepare($conn, $sql)) {
            mysqli_stmt_bind_param($stmt, "ssss", $name, $email, $subject, $message);
            
            if (mysqli_stmt_execute($stmt)) {
                $success = "Terima kasih $name, pesan Anda telah terkirim!";
                
                // Reset form setelah sukses
                $name = $email = $subject = $message = '';
                
                // Simpan di session untuk notifikasi
                $_SESSION['message_success'] = $success;
                
                // Redirect untuk menghindari resubmit
                header("Location: " . $_SERVER['PHP_SELF'] . "?success=1");
                exit();
            } else {
                $error = "Terjadi kesalahan. Silakan coba lagi.";
            }
            mysqli_stmt_close($stmt);
        }
    }
}

// Jika ada success message dari redirect
if (isset($_GET['success']) && $_GET['success'] == 1) {
    if (isset($_SESSION['message_success'])) {
        $success = $_SESSION['message_success'];
        unset($_SESSION['message_success']);
    }
}

// Hitung total pesan yang sudah masuk (untuk info)
$total_messages = 0;
$result = mysqli_query($conn, "SELECT COUNT(*) as total FROM contacts");
if ($result) {
    $row = mysqli_fetch_assoc($result);
    $total_messages = $row['total'];
}
?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kontak - Bloomify</title>
    
    <!-- Google Font - Poppins -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    
    <!-- Font Awesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    
    <style>
        /* VARIABLES */
        :root {
            --pink-light: #FADDE1;
            --pink-medium: #FFCAD4;
            --pink-medium-dark: #FFC4D6;
            --pink-dark: #FF97B7;
            --pink-darker: #FF7AA2;
            --pink-deep: #E05780;
            --white: #FFFFFF;
        }

        /* RESET & BASE STYLES */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Poppins', sans-serif;
        }

        body {
            background-color: var(--white);
            color: #333;
            line-height: 1.6;
        }

        a {
            text-decoration: none;
            color: inherit;
        }

        ul {
            list-style: none;
        }

        .container {
            width: 90%;
            max-width: 1200px;
            margin: 0 auto;
        }

        /* NOTIFICATION STYLES */
        .notification {
            position: fixed;
            top: 100px;
            right: 30px;
            background: var(--pink-deep);
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 1002;
            font-weight: 500;
            transform: translateX(100%);
            transition: transform 0.5s ease;
            opacity: 0;
        }

        .notification.show {
            transform: translateX(0);
            opacity: 1;
        }

        .notification.success {
            background: #28a745;
        }

        .notification.error {
            background: #dc3545;
        }

        /* LOGO STYLES */
        .logo {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .logo .icon {
            font-size: 1.8rem;
            color: var(--pink-darker);
        }

        .logo .text {
            font-size: 1.8rem;
            font-weight: 700;
            color: var(--pink-deep);
        }

        .logo .highlight {
            color: var(--pink-darker);
        }

        /* HEADER STYLES */
        header {
            background-color: var(--white);
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            position: sticky;
            top: 0;
            z-index: 1000;
        }

        .header-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 15px 0;
            position: relative;
        }

        nav ul {
            display: flex;
        }

        nav ul li {
            margin-left: 30px;
        }

        nav ul li a {
            font-weight: 600;
            color: #555;
            transition: color 0.3s;
            position: relative;
        }

        nav ul li a:hover,
        nav ul li a.active {
            color: var(--pink-deep);
        }

        nav ul li a::after {
            content: '';
            position: absolute;
            bottom: -5px;
            left: 0;
            width: 0;
            height: 2px;
            background-color: var(--pink-deep);
            transition: width 0.3s;
        }

        nav ul li a:hover::after,
        nav ul li a.active::after {
            width: 100%;
        }

        .mobile-menu-btn {
            display: none;
            background: none;
            border: none;
            font-size: 1.5rem;
            color: var(--pink-deep);
            cursor: pointer;
        }

        /* CONTACT PAGE STYLES */
        .contact-page {
            padding: 80px 0 40px;
        }

        .contact-header {
            text-align: center;
            margin-bottom: 40px;
        }

        .contact-header h1 {
            font-size: 2.5rem;
            color: var(--pink-deep);
            margin-bottom: 15px;
        }

        .contact-header p {
            color: #666;
            font-size: 1.1rem;
        }

        .contact-content {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 40px;
        }

        .contact-info {
            background-color: var(--pink-light);
            padding: 30px;
            border-radius: 15px;
        }

        .contact-info h2 {
            color: var(--pink-deep);
            margin-bottom: 20px;
            font-size: 1.8rem;
        }

        .contact-info p {
            margin-bottom: 25px;
            color: #555;
        }

        .contact-details {
            margin-bottom: 30px;
        }

        .contact-detail {
            display: flex;
            align-items: flex-start;
            margin-bottom: 20px;
        }

        .contact-detail i {
            font-size: 1.2rem;
            color: var(--pink-deep);
            margin-right: 15px;
            margin-top: 5px;
        }

        .contact-detail-text h3 {
            font-size: 1.1rem;
            margin-bottom: 5px;
            color: #333;
        }

        .contact-detail-text p {
            color: #666;
            margin-bottom: 0;
        }

        .social-links-contact {
            display: flex;
            gap: 15px;
        }

        .social-links-contact a {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            background-color: var(--pink-medium);
            border-radius: 50%;
            transition: background-color 0.3s;
            color: var(--pink-deep);
        }

        .social-links-contact a:hover {
            background-color: var(--pink-darker);
            color: white;
        }

        .contact-form {
            background-color: white;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
        }

        .contact-form h2 {
            color: var(--pink-deep);
            margin-bottom: 20px;
            font-size: 1.8rem;
        }

        .form-group {
            margin-bottom: 20px;
        }

        .form-group label {
            display: block;
            margin-bottom: 8px;
            font-weight: 600;
            color: #555;
        }

        .form-group input,
        .form-group textarea {
            width: 100%;
            padding: 12px 15px;
            border: 2px solid var(--pink-light);
            border-radius: 8px;
            font-size: 1rem;
            transition: border-color 0.3s;
        }

        .form-group input:focus,
        .form-group textarea:focus {
            outline: none;
            border-color: var(--pink-darker);
        }

        .form-group textarea {
            resize: vertical;
            min-height: 120px;
        }

        .btn {
            display: inline-block;
            padding: 12px 24px;
            border-radius: 30px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            text-align: center;
            border: none;
            font-size: 1rem;
        }

        .btn-primary {
            background-color: var(--pink-darker);
            color: var(--white);
            border: 2px solid var(--pink-darker);
        }

        .btn-primary:hover {
            background-color: var(--pink-deep);
            border-color: var(--pink-deep);
            transform: translateY(-3px);
            box-shadow: 0 5px 15px rgba(224, 87, 128, 0.3);
        }

        .map-container {
            margin-top: 40px;
            grid-column: 1 / -1;
        }

        .map-container h2 {
            color: var(--pink-deep);
            margin-bottom: 20px;
            font-size: 1.8rem;
            text-align: center;
        }

        .map-placeholder {
            height: 400px;
            background-color: var(--pink-light);
            border-radius: 15px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--pink-deep);
            font-size: 1.2rem;
        }

        /* FOOTER STYLES */
        footer {
            background-color: #333;
            color: var(--white);
            padding: 70px 0 20px;
            margin-top: 60px;
        }

        .footer-content {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 40px;
            margin-bottom: 50px;
        }

        .footer-column h3 {
            font-size: 1.3rem;
            margin-bottom: 20px;
            color: var(--pink-medium);
            position: relative;
            padding-bottom: 10px;
        }

        .footer-column h3::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            width: 50px;
            height: 2px;
            background-color: var(--pink-medium);
        }

        .footer-column p {
            margin-bottom: 20px;
            opacity: 0.8;
        }

        .footer-links li {
            margin-bottom: 10px;
        }

        .footer-links a {
            opacity: 0.8;
            transition: opacity 0.3s, color 0.3s;
        }

        .footer-links a:hover {
            opacity: 1;
            color: var(--pink-medium);
        }

        .social-links {
            display: flex;
            gap: 15px;
            margin-top: 20px;
        }

        .social-links a {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            background-color: rgba(255, 255, 255, 0.1);
            border-radius: 50%;
            transition: background-color 0.3s;
        }

        .social-links a:hover {
            background-color: var(--pink-medium);
        }

        .footer-bottom {
            text-align: center;
            padding-top: 20px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            opacity: 0.7;
        }

        /* MESSAGE INFO */
        .message-info {
            background: var(--pink-light);
            padding: 10px 15px;
            border-radius: 8px;
            margin-bottom: 20px;
            text-align: center;
            font-size: 0.9rem;
            color: var(--pink-deep);
        }

        /* RESPONSIVE */
        @media (max-width: 768px) {
            .mobile-menu-btn {
                display: block;
            }
            
            nav {
                position: fixed;
                top: 70px;
                left: 0;
                width: 100%;
                background-color: var(--white);
                box-shadow: 0 5px 10px rgba(0, 0, 0, 0.1);
                transform: translateY(-100%);
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s;
            }
            
            nav.active {
                transform: translateY(0);
                opacity: 1;
                visibility: visible;
            }
            
            nav ul {
                flex-direction: column;
                padding: 20px;
            }
            
            nav ul li {
                margin: 0 0 15px 0;
            }
            
            .contact-header h1 {
                font-size: 2rem;
            }
            
            .contact-content {
                grid-template-columns: 1fr;
            }
        }

        @media (max-width: 480px) {
            .contact-header h1 {
                font-size: 1.8rem;
            }
            
            .contact-info, .contact-form {
                padding: 20px;
            }
        }
    </style>
</head>

<body>
    <!-- NOTIFICATION AREA -->
    <?php if (!empty($success)): ?>
    <div class="notification show success" id="successNotification">
        <?php echo $success; ?>
    </div>
    <?php endif; ?>
    
    <?php if (!empty($error)): ?>
    <div class="notification show error" id="errorNotification">
        <?php echo $error; ?>
    </div>
    <?php endif; ?>

    <!-- Navbar Start -->
    <header>
        <div class="container header-container">
            <div class="logo">
                <span class="icon"><i class="fas fa-seedling"></i></span>
                <span class="text">Blo<span class="highlight">mmi</span>fy</span>
            </div>
            
            <button class="mobile-menu-btn" id="mobileMenuBtn">
                <i class="fas fa-bars"></i>
            </button>
            
            <nav id="mainNav">
                <ul>
                    <li><a href="home_page.html">Beranda</a></li>
                    <li><a href="products.html">Semua Produk</a></li>
                    <li><a href="contact.php" class="active">Kontak</a></li>
                    <li><a href="about.html">Tentang Kami</a></li>
                </ul>
            </nav>
        </div>
    </header>
    <!-- Navbar End -->

    <!-- Contact Page Content -->
    <section class="contact-page">
        <div class="container">
            <div class="contact-header">
                <h1>Hubungi Kami</h1>
                <p>Kami siap membantu Anda dengan segala pertanyaan tentang produk dan layanan kami</p>
                
                <!-- Info total pesan -->
                <div class="message-info">
                    <i class="fas fa-envelope"></i> 
                    <?php echo $total_messages; ?> pesan sudah diterima
                </div>
            </div>
            
            <div class="contact-content">
                <div class="contact-info">
                    <h2>Informasi Kontak</h2>
                    <p>Jangan ragu untuk menghubungi kami jika Anda memiliki pertanyaan atau membutuhkan bantuan. Tim kami siap membantu Anda dengan senang hati.</p>
                    
                    <div class="contact-details">
                        <div class="contact-detail">
                            <i class="fas fa-map-marker-alt"></i>
                            <div class="contact-detail-text">
                                <h3>Alamat</h3>
                                <p>Jl. Bunga Indah No. 123, Jakarta Pusat, 10110</p>
                            </div>
                        </div>
                        
                        <div class="contact-detail">
                            <i class="fas fa-phone"></i>
                            <div class="contact-detail-text">
                                <h3>Telepon</h3>
                                <p>(021) 1234-5678</p>
                            </div>
                        </div>
                        
                        <div class="contact-detail">
                            <i class="fas fa-envelope"></i>
                            <div class="contact-detail-text">
                                <h3>Email</h3>
                                <p>info@bloomify.com</p>
                            </div>
                        </div>
                        
                        <div class="contact-detail">
                            <i class="fas fa-clock"></i>
                            <div class="contact-detail-text">
                                <h3>Jam Operasional</h3>
                                <p>Senin - Minggu: 08.00 - 20.00 WIB</p>
                            </div>
                        </div>
                    </div>
                    
                    <h3>Ikuti Kami</h3>
                    <div class="social-links-contact">
                        <a href="#" title="Facebook"><i class="fab fa-facebook-f"></i></a>
                        <a href="#" title="Instagram"><i class="fab fa-instagram"></i></a>
                        <a href="#" title="Twitter"><i class="fab fa-twitter"></i></a>
                        <a href="#" title="YouTube"><i class="fab fa-youtube"></i></a>
                    </div>
                </div>
                
                <div class="contact-form">
                    <h2>Kirim Pesan</h2>
                    <form method="POST" action="<?php echo htmlspecialchars($_SERVER["PHP_SELF"]); ?>">
                        <div class="form-group">
                            <label for="name">Nama Lengkap *</label>
                            <input type="text" id="name" name="name" 
                                   value="<?php echo htmlspecialchars($name); ?>" 
                                   required 
                                   placeholder="Masukkan nama lengkap Anda">
                        </div>
                        
                        <div class="form-group">
                            <label for="email">Email *</label>
                            <input type="email" id="email" name="email" 
                                   value="<?php echo htmlspecialchars($email); ?>" 
                                   required 
                                   placeholder="Masukkan alamat email Anda">
                        </div>
                        
                        <div class="form-group">
                            <label for="subject">Subjek *</label>
                            <input type="text" id="subject" name="subject" 
                                   value="<?php echo htmlspecialchars($subject); ?>" 
                                   required 
                                   placeholder="Masukkan subjek pesan">
                        </div>
                        
                        <div class="form-group">
                            <label for="message">Pesan *</label>
                            <textarea id="message" name="message" 
                                      required 
                                      placeholder="Tulis pesan Anda di sini..."><?php echo htmlspecialchars($message); ?></textarea>
                        </div>
                        
                        <button type="submit" name="submit_contact" class="btn btn-primary">
                            <i class="fas fa-paper-plane"></i> Kirim Pesan
                        </button>
                        
                        <p style="margin-top: 10px; font-size: 0.9rem; color: #666;">
                            <i class="fas fa-info-circle"></i> Bidang yang ditandai (*) wajib diisi
                        </p>
                    </form>
                </div>
            </div>
            
            <div class="map-container">
                <h2>Lokasi Kami</h2>
                <div class="map-placeholder">
                    <i class="fas fa-map-marked-alt"></i>
                    <span style="margin-left: 10px;">Jl. Bunga Indah No. 123, Jakarta Pusat</span>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer Start -->
    <footer>
        <div class="container">
            <div class="footer-content">
                <div class="footer-column">
                    <h3>Bloomify</h3>
                    <p>Toko bunga online terpercaya dengan kualitas bunga terbaik untuk setiap momen spesial Anda.</p>
                    <div class="social-links">
                        <a href="#" title="Facebook"><i class="fab fa-facebook-f"></i></a>
                        <a href="#" title="Instagram"><i class="fab fa-instagram"></i></a>
                        <a href="#" title="Twitter"><i class="fab fa-twitter"></i></a>
                        <a href="#" title="YouTube"><i class="fab fa-youtube"></i></a>
                    </div>
                </div>
                
                <div class="footer-column">
                    <h3>Produk</h3>
                    <ul class="footer-links">
                        <li><a href="#">Buket Bunga</a></li>
                        <li><a href="#">Bunga Potong</a></li>
                        <li><a href="#">Rangkaian Bunga</a></li>
                        <li><a href="#">Tanaman Hias</a></li>
                    </ul>
                </div>
                
                <div class="footer-column">
                    <h3>Bantuan</h3>
                    <ul class="footer-links">
                        <li><a href="#">Cara Memesan</a></li>
                        <li><a href="#">Pengiriman</a></li>
                        <li><a href="#">Pembayaran</a></li>
                        <li><a href="#">FAQ</a></li>
                    </ul>
                </div>
                
                <div class="footer-column">
                    <h3>Kontak</h3>
                    <ul class="footer-links">
                        <li><i class="fas fa-map-marker-alt"></i> Jl. Bunga Indah No. 123, Jakarta</li>
                        <li><i class="fas fa-phone"></i> (021) 1234-5678</li>
                        <li><i class="fas fa-envelope"></i> info@bloomify.com</li>
                        <li><i class="fas fa-clock"></i> Buka Setiap Hari: 08.00 - 20.00 WIB</li>
                    </ul>
                </div>
            </div>
            
            <div class="footer-bottom">
                <p>&copy; <?php echo date('Y'); ?> Bloomify. All rights reserved. | 
                   <a href="contact.php" style="color: var(--pink-medium);">Hubungi Kami</a></p>
            </div>
        </div>
    </footer>
    <!-- Footer End -->

    <!-- JavaScript -->
    <script>
        // Mobile Menu Toggle
        document.getElementById('mobileMenuBtn').addEventListener('click', function() {
            document.getElementById('mainNav').classList.toggle('active');
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            const nav = document.getElementById('mainNav');
            const menuBtn = document.getElementById('mobileMenuBtn');
            
            if (!nav.contains(e.target) && !menuBtn.contains(e.target) && nav.classList.contains('active')) {
                nav.classList.remove('active');
            }
        });
        
        // Auto-hide notifications
        setTimeout(function() {
            const notifications = document.querySelectorAll('.notification');
            notifications.forEach(function(notification) {
                notification.classList.remove('show');
                setTimeout(function() {
                    notification.remove();
                }, 500);
            });
        }, 5000);
        
        // Form validation before submit
        document.querySelector('form').addEventListener('submit', function(e) {
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            
            if (!name || !email || !subject || !message) {
                e.preventDefault();
                alert('Harap lengkapi semua field yang wajib diisi!');
                return false;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                e.preventDefault();
                alert('Format email tidak valid!');
                return false;
            }
            
            return true;
        });
        
        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        console.log('Halaman Contact Bloomify siap digunakan!');
        console.log('Database terhubung: <?php echo mysqli_get_host_info($conn); ?>');
    </script>
</body>
</html>

<?php
// Tutup koneksi database
mysqli_close($conn);
?>