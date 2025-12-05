 // Inisialisasi keranjang dan wishlist
let cart = JSON.parse(localStorage.getItem('bloomifyCart')) || {};
let wishlist = JSON.parse(localStorage.getItem('bloomifyWishlist')) || {};

// Fungsi untuk update counter di navbar
function updateNavCounters() {
    const cartCount = Object.keys(cart).length;
    const wishlistCount = Object.keys(wishlist).length;
    
    document.querySelector('.cart-counter').textContent = cartCount;
    document.querySelector('.wishlist-counter').textContent = wishlistCount;
}

// Fungsi untuk toggle mobile menu
function toggleMobileMenu() {
    document.getElementById('mainNav').classList.toggle('active');
}

// Fungsi untuk menutup mobile menu
function closeMobileMenu() {
    document.getElementById('mainNav').classList.remove('active');
}

// Fungsi untuk menampilkan notifikasi
function showNotification(message) {
    // Buat elemen notifikasi
    const notification = document.createElement('div');
    notification.style.cssText = `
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
        transform: translateX(100%) scale(0.9);
        transition: all 0.5s cubic-bezier(0.68, -0.55, 0.27, 1.55);
        opacity: 0;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animasi masuk
    setTimeout(() => {
        notification.style.transform = 'translateX(0) scale(1)';
        notification.style.opacity = '1';
    }, 100);
    
    // Animasi keluar setelah 3 detik
    setTimeout(() => {
        notification.style.transform = 'translateX(100%) scale(0.9)';
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 3000);
}

// Fungsi untuk navigasi ke halaman lain
function navigateTo(page) {
    if (page === 'home_page.html') {
        window.location.href = 'home_page.html';
    } else {
        showNotification(`Navigating to ${page}`);
        // Untuk halaman lain, bisa ditambahkan redirect sesuai kebutuhan
    }
}

// Inisialisasi event listeners setelah DOM selesai dimuat
document.addEventListener('DOMContentLoaded', function() {
    // Inisialisasi counter saat halaman dimuat
    updateNavCounters();
    
    // Mobile Menu Toggle
    document.getElementById('mobileMenuBtn').addEventListener('click', toggleMobileMenu);
    
    // Event listener untuk navigasi beranda - DIPERBAIKI
    document.querySelectorAll('.nav-home').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            closeMobileMenu();
            navigateTo('home_page.html');
        });
    });
    
    // Event listener untuk navigasi semua produk - DIPERBAIKI
    document.querySelectorAll('.nav-all-products').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            closeMobileMenu();
            // Arahkan ke homepage dulu, karena fitur produk ada di homepage
            navigateTo('home_page.html');
        });
    });
    
    // Event listener untuk navigasi rekomendasi - DIPERBAIKI
    document.querySelectorAll('.nav-rekomendasi').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            closeMobileMenu();
            // Arahkan ke homepage dulu
            navigateTo('home_page.html');
        });
    });
    
    // Event listener untuk navigasi kategori - DIPERBAIKI
    document.querySelectorAll('.nav-categories').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            closeMobileMenu();
            // Arahkan ke homepage dulu, karena fitur kategori ada di homepage
            navigateTo('home_page.html');
        });
    });
    
    // Event listener untuk navigasi edukasi - DIPERBAIKI
    document.querySelectorAll('.nav-education').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            closeMobileMenu();
            // Arahkan ke homepage dulu, karena fitur edukasi ada di homepage
            navigateTo('home_page.html');
        });
    });
    
    // Event listener untuk navigasi surat - DIPERBAIKI
    document.querySelectorAll('.nav-surat').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            closeMobileMenu();
            // Navigasi ke halaman surat
            window.location.href = 'surat2.html';
        });
    });
    
    // Event listener untuk navigasi kontak (current page) - DIPERBAIKI
    document.querySelectorAll('.nav-contact').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            closeMobileMenu();
            showNotification('You are already on Kontak page');
        });
    });
    
    // Event listener untuk navigasi pencarian
    document.getElementById('search-nav').addEventListener('click', function(e) {
        e.preventDefault();
        closeMobileMenu();
        showNotification('Search feature coming soon');
    });
    
    // Event listener untuk navigasi wishlist
    document.getElementById('wishlist-nav').addEventListener('click', function(e) {
        e.preventDefault();
        closeMobileMenu();
        showNotification('Wishlist feature coming soon');
    });
    
    // Event listener untuk navigasi keranjang
    document.getElementById('cart-nav').addEventListener('click', function(e) {
        e.preventDefault();
        closeMobileMenu();
        showNotification('Cart feature coming soon');
    });
    
    // Event listener untuk navigasi profil
    document.getElementById('profile-nav').addEventListener('click', function(e) {
        e.preventDefault();
        closeMobileMenu();
        showNotification('Profile feature coming soon');
    });
    
    // Tutup mobile menu saat klik di luar menu
    document.addEventListener('click', function(e) {
        const nav = document.getElementById('mainNav');
        const menuBtn = document.getElementById('mobileMenuBtn');
        
        if (nav.classList.contains('active') && 
            !nav.contains(e.target) && 
            !menuBtn.contains(e.target)) {
            closeMobileMenu();
        }
    });
    
    // Tutup mobile menu saat resize window (jika ukuran window berubah menjadi desktop)
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            closeMobileMenu();
        }
    });
    
    // Form submission
    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        showNotification('Thank you for your message! We will get back to you soon.');
        this.reset();
    });
    
    // Footer navigation - DIPERBAIKI
    document.querySelectorAll('.footer-links .nav-category').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            closeMobileMenu();
            // Arahkan ke homepage dulu
            navigateTo('home_page.html');
        });
    });

    document.querySelectorAll('.footer-links .nav-all-products').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            closeMobileMenu();
            // Arahkan ke homepage dulu
            navigateTo('home_page.html');
        });
    });

    document.querySelectorAll('.footer-links .nav-voucher').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            closeMobileMenu();
            // Arahkan ke homepage dulu
            navigateTo('home_page.html');
        });
    });

    // Other footer links
    document.querySelectorAll('.footer-links a:not(.nav-category):not(.nav-all-products):not(.nav-voucher)').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            closeMobileMenu();
            showNotification('This page is coming soon');
        });
    });
});