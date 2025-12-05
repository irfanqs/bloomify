# Integrasi Backend Newsletter & Checkout - Home Page

## 📋 Ringkasan Integrasi

Dokumen ini menjelaskan integrasi backend untuk fitur **Newsletter Subscription** dan **Checkout (Pembuatan Pesanan)** pada `home_page.html`.

---

## ✅ Yang Sudah Diintegrasikan

### 1. **Newsletter Subscription** (Berlangganan Newsletter)

#### Lokasi di Home Page
- **Form Newsletter**: Baris ~4135 di `home_page.html`
- Terletak di bagian footer halaman

#### Perubahan yang Dilakukan
```html
<!-- SEBELUM -->
<form class="newsletter-form">
    <input type="email" placeholder="Masukkan alamat email Anda" required>
    <button type="submit">Berlangganan</button>
</form>

<!-- SESUDAH -->
<form class="newsletter-form" id="newsletterForm" data-newsletter-form>
    <input type="email" id="newsletterEmail" name="email" 
           placeholder="Masukkan alamat email Anda" required>
    <button type="submit">Berlangganan</button>
</form>
```

#### Cara Kerja
1. Form memiliki attribute `data-newsletter-form` yang akan otomatis terdeteksi oleh `js/newsletter-checkout.js`
2. Ketika user submit email, data akan dikirim ke `api/newsletter.php`
3. Email akan disimpan ke tabel `newsletter_subscribers` di database
4. Notifikasi sukses/error akan muncul menggunakan sistem notifikasi yang ada

#### Backend API
- **Endpoint**: `api/newsletter.php`
- **Action**: `subscribe`
- **Database Table**: `newsletter_subscribers`
- **Columns**: `id`, `email`, `name`, `subscribed_at`, `is_active`, `unsubscribed_at`

---

### 2. **Checkout / Pembuatan Pesanan**

#### Lokasi di Home Page
- **Form Checkout**: Baris ~4980-5030 di `home_page.html`
- **Fungsi Handler**: `showOrderSuccessPage()` (baris ~7152)

#### Perubahan yang Dilakukan

##### A. Form Pengiriman - Tambah Field Email
```html
<!-- DITAMBAHKAN -->
<div class="form-group">
    <label for="shippingEmail">Email</label>
    <input type="email" id="shippingEmail" name="shippingEmail" required>
</div>
```

**Alasan**: Untuk mendukung guest checkout (user yang belum login) dan memastikan setiap pesanan memiliki email kontak.

##### B. Fungsi `showCheckoutPage()` - Auto-fill Data User
```javascript
function showCheckoutPage() {
    // Auto-fill email dari user yang login
    const currentUser = authSystem.getCurrentUser();
    if (currentUser) {
        document.getElementById('shippingEmail').value = currentUser.email || '';
        // ... auto-fill data lainnya jika ada
    }
    renderCheckoutItems();
}
```

##### C. Fungsi `showOrderSuccessPage()` - Integrasi Database
**SEBELUM**: 
- Hanya menyimpan ke `localStorage`
- Nomor pesanan di-generate lokal (format: `#BLM-YYYYMMDD-XXX`)

**SESUDAH**:
- ✅ Kirim data ke `api/orders.php` untuk disimpan ke database
- ✅ Gunakan nomor pesanan dari backend (format: `ORD-YYYYMMDD-XXXXX`)
- ✅ Fallback ke localStorage jika API gagal
- ✅ Tampilkan notifikasi sukses dengan nomor pesanan

```javascript
async function showOrderSuccessPage() {
    // Ambil data dari form
    const formData = new FormData(document.getElementById('shippingForm'));
    
    // Siapkan data pesanan
    const orderData = {
        customer_name: formData.get('shippingName'),
        customer_email: formData.get('shippingEmail'),
        customer_phone: formData.get('shippingPhone'),
        shipping_address: formData.get('shippingAddress'),
        shipping_city: formData.get('shippingCity'),
        shipping_postal_code: formData.get('shippingPostalCode'),
        shipping_notes: formData.get('shippingNotes') || '',
        payment_method: selectedPaymentMethod,
        shipping_cost: 15000,
        items: currentOrderItems.map(item => ({
            product_name: item.name,
            quantity: item.quantity,
            price: item.price,
            variant_info: `${item.selectedColor} | ${item.selectedSize}`
        }))
    };
    
    try {
        // Kirim ke database
        const response = await BloomifyCheckout.createOrder(orderData);
        
        if (response.success) {
            // Gunakan nomor pesanan dari backend
            const orderNumber = response.order_number;
            // Update UI, kosongkan cart, dsb.
        }
    } catch (error) {
        // Fallback ke localStorage jika gagal
        console.error('Error:', error);
    }
}
```

#### Backend API
- **Endpoint**: `api/orders.php`
- **Action**: `create_order`
- **Database Tables**: 
  - `orders` - Data utama pesanan
  - `order_items` - Detail item yang dipesan
  - `order_status_history` - Riwayat perubahan status

#### Data yang Disimpan ke Database

**Table `orders`:**
- `order_number` - Nomor pesanan unik (contoh: ORD-20251205-00123)
- `user_id` - ID user (jika login), NULL jika guest
- `customer_name` - Nama penerima
- `customer_email` - Email customer
- `customer_phone` - Nomor telepon
- `shipping_address` - Alamat lengkap
- `shipping_city` - Kota
- `shipping_postal_code` - Kode pos
- `shipping_notes` - Catatan pengiriman
- `payment_method` - Metode pembayaran (transfer/cod/ewallet/credit-card)
- `subtotal` - Total harga produk
- `shipping_cost` - Biaya pengiriman
- `total_amount` - Total keseluruhan
- `order_status` - Status pesanan (default: pending)
- `created_at` - Waktu pembuatan

**Table `order_items`:**
- `order_id` - Foreign key ke table orders
- `product_name` - Nama produk
- `variant_info` - Info varian (warna, ukuran)
- `quantity` - Jumlah
- `price` - Harga satuan
- `subtotal` - Total per item

**Table `order_status_history`:**
- `order_id` - Foreign key ke table orders
- `status` - Status baru
- `notes` - Catatan perubahan
- `created_at` - Waktu perubahan

---

## 🔧 File yang Dimodifikasi

### 1. `home_page.html`
**Perubahan**:
- ✅ Newsletter form: Tambah `id="newsletterForm"`, `id="newsletterEmail"`, `data-newsletter-form`
- ✅ Checkout form: Tambah field email (`shippingEmail`)
- ✅ Fungsi `showCheckoutPage()`: Auto-fill email user
- ✅ Fungsi `showOrderSuccessPage()`: Integrasi API backend
- ✅ Script tag: Tambah `<script src="js/newsletter-checkout.js"></script>`

---

## 📦 File Backend yang Sudah Ada

### 1. `database_schema.sql`
Berisi struktur tabel untuk:
- `newsletter_subscribers`
- `orders`
- `order_items`
- `order_status_history`

**Status**: ✅ Sudah di-import ke database `user_db`

### 2. `api/newsletter.php`
**Aksi yang Tersedia**:
- `subscribe` - Berlangganan newsletter
- `unsubscribe` - Berhenti berlangganan
- `check_subscription` - Cek status langganan

**Status**: ✅ Siap digunakan

### 3. `api/orders.php`
**Aksi yang Tersedia**:
- `create_order` - Buat pesanan baru ✅ DIGUNAKAN
- `get_order` - Ambil detail pesanan by order_number
- `get_user_orders` - Ambil riwayat pesanan user
- `update_order_status` - Update status pesanan (admin only)

**Status**: ✅ Siap digunakan

### 4. `js/newsletter-checkout.js`
**Object yang Tersedia**:
- `BloomifyNewsletter` - Handle newsletter subscription
  - `.subscribe(email, name)`
  - `.unsubscribe(email)`
  - `.checkSubscription(email)`

- `BloomifyCheckout` - Handle checkout & orders ✅ DIGUNAKAN
  - `.createOrder(orderData)` ← Dipanggil dari `showOrderSuccessPage()`
  - `.getOrder(orderNumber)`
  - `.getUserOrders()`
  - `.updateOrderStatus(orderId, status, notes)`

**Auto-setup**:
- Form dengan attribute `data-newsletter-form` otomatis terintegrasi

**Status**: ✅ Sudah di-include di `home_page.html`

---

## 🧪 Cara Testing

### Test Newsletter Subscription

1. Buka `home_page.html` di browser
2. Scroll ke bagian footer
3. Masukkan email di form newsletter
4. Klik tombol "Berlangganan"
5. **Expected Result**:
   - ✅ Notifikasi sukses muncul
   - ✅ Email tersimpan di table `newsletter_subscribers`
   - ✅ Subscribe ulang dengan email sama = update `is_active` jadi 1

**Cek Database**:
```sql
SELECT * FROM newsletter_subscribers ORDER BY subscribed_at DESC;
```

---

### Test Checkout / Pembuatan Pesanan

1. Buka `home_page.html` di browser
2. Klik tombol "Beli Sekarang" pada produk
3. Klik "Lanjut ke Checkout" di halaman konfirmasi
4. Isi semua data pengiriman:
   - Nama Penerima
   - **Email** ← FIELD BARU
   - Nomor Telepon
   - Alamat Lengkap
   - Kota
   - Kode Pos
   - Catatan (opsional)
5. Pilih metode pembayaran
6. Klik "Buat Pesanan"
7. **Expected Result**:
   - ✅ Halaman sukses muncul dengan nomor pesanan dari backend
   - ✅ Notifikasi: "Pesanan berhasil dibuat! Nomor pesanan: ORD-YYYYMMDD-XXXXX"
   - ✅ Data tersimpan di table `orders` dan `order_items`
   - ✅ Cart dikosongkan untuk produk yang sudah checkout

**Cek Database**:
```sql
-- Lihat pesanan terbaru
SELECT * FROM orders ORDER BY created_at DESC LIMIT 1;

-- Lihat detail item pesanan terbaru
SELECT oi.* FROM order_items oi
JOIN orders o ON oi.order_id = o.id
ORDER BY o.created_at DESC LIMIT 10;

-- Lihat riwayat status
SELECT osh.* FROM order_status_history osh
JOIN orders o ON osh.order_id = o.id
ORDER BY o.created_at DESC, osh.created_at DESC;
```

---

## 🎯 Fitur yang Sudah Berfungsi

### Newsletter
- ✅ Subscribe dengan email
- ✅ Validasi email format
- ✅ Cegah duplicate email (soft delete & reactivate)
- ✅ Notifikasi sukses/error
- ✅ Auto-setup via `data-newsletter-form`

### Checkout
- ✅ Form lengkap dengan email
- ✅ Auto-fill data user yang login
- ✅ Support guest checkout
- ✅ Validasi form sebelum submit
- ✅ Kirim data ke backend API
- ✅ Generate nomor pesanan unik (ORD-YYYYMMDD-XXXXX)
- ✅ Simpan order + items + status history ke database
- ✅ Kosongkan cart setelah checkout sukses
- ✅ Fallback ke localStorage jika API error
- ✅ Notifikasi dengan nomor pesanan

---

## 🔒 Keamanan

### API Endpoints
- ✅ Input sanitization dengan `htmlspecialchars()`
- ✅ Email validation dengan `filter_var()`
- ✅ Prepared statements untuk semua query SQL (cegah SQL injection)
- ✅ Session management untuk user authentication
- ✅ CSRF protection (menggunakan session)

### Database
- ✅ Foreign key constraints
- ✅ Indexed columns untuk performa
- ✅ Timestamps untuk audit trail
- ✅ Soft delete untuk newsletter (is_active flag)

---

## 📊 Database Schema Summary

### Table: `newsletter_subscribers`
```sql
CREATE TABLE newsletter_subscribers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255),
    subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_active TINYINT(1) DEFAULT 1,
    unsubscribed_at TIMESTAMP NULL
);
```

### Table: `orders`
```sql
CREATE TABLE orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    user_id INT NULL,
    customer_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(50) NOT NULL,
    shipping_address TEXT NOT NULL,
    shipping_city VARCHAR(100) NOT NULL,
    shipping_postal_code VARCHAR(20) NOT NULL,
    shipping_notes TEXT,
    payment_method VARCHAR(50) NOT NULL,
    subtotal DECIMAL(15,2) NOT NULL,
    shipping_cost DECIMAL(15,2) NOT NULL,
    total_amount DECIMAL(15,2) NOT NULL,
    order_status ENUM(...) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES user_form(id)
);
```

### Table: `order_items`
```sql
CREATE TABLE order_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    variant_info VARCHAR(255),
    quantity INT NOT NULL,
    price DECIMAL(15,2) NOT NULL,
    subtotal DECIMAL(15,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id)
);
```

### Table: `order_status_history`
```sql
CREATE TABLE order_status_history (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    status VARCHAR(50) NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id)
);
```

---

## 🚀 Next Steps (Opsional)

Untuk pengembangan lebih lanjut:

1. **Admin Dashboard untuk Orders**
   - Lihat semua pesanan
   - Update status pesanan
   - Ekspor laporan penjualan

2. **Email Notifications**
   - Kirim konfirmasi email saat checkout
   - Kirim update status pesanan
   - Kirim newsletter berkala

3. **User Dashboard**
   - Lihat riwayat pesanan
   - Track status pesanan realtime
   - Download invoice

4. **Payment Gateway Integration**
   - Midtrans / Xendit untuk transfer otomatis
   - Webhook untuk update status pembayaran

5. **Newsletter Management**
   - Admin bisa kirim newsletter
   - Template newsletter
   - Analytics subscriber

---

## 📞 Troubleshooting

### Newsletter tidak tersimpan
**Cek**:
1. Console browser: Ada error dari `api/newsletter.php`?
2. Database: Table `newsletter_subscribers` ada?
3. File `js/newsletter-checkout.js` ter-load?
4. Network tab: Request ke API berhasil?

**Solusi**:
- Pastikan `database_schema.sql` sudah di-import
- Pastikan PHP server running
- Clear browser cache

### Checkout tidak tersimpan
**Cek**:
1. Console browser: Ada error?
2. Form validation: Semua field terisi?
3. Payment method: Sudah dipilih?
4. Database connection di `config.php`

**Solusi**:
- Periksa error di console
- Test `api/orders.php` dengan Postman
- Cek log PHP error: `tail -f /var/log/php/error.log`

---

## 📝 Changelog

### v1.0.0 - 2024-12-05
- ✅ Newsletter integration ke home_page.html
- ✅ Checkout integration dengan email field
- ✅ Backend API untuk newsletter & orders
- ✅ Database schema imported
- ✅ Auto-fill user data di checkout
- ✅ Fallback mechanism jika API error
- ✅ Dokumentasi lengkap

---

## 👨‍💻 Developer Notes

### Important Variables
```javascript
// Newsletter
- newsletterForm: DOM element form newsletter
- newsletterEmail: DOM element input email

// Checkout
- currentOrderItems: Array produk yang akan checkout
- selectedPaymentMethod: Metode pembayaran yang dipilih
- shippingForm: DOM element form pengiriman
```

### API Response Format
```javascript
// Success
{
    success: true,
    message: "...",
    order_number: "ORD-20251205-00123" // untuk orders
}

// Error
{
    success: false,
    message: "Error message"
}
```

---

**Dokumentasi dibuat**: 5 Desember 2024
**Last Updated**: 5 Desember 2024
