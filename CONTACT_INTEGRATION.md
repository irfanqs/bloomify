# Bloomify Contact System Integration

## 📋 Overview
Sistem contact Bloomify sudah terintegrasi dengan database MySQL dan menyimpan semua pesan dari customer.

## 🗄️ Database Structure

**Table:** `contacts` (database: `user_db`)

| Field | Type | Description |
|-------|------|-------------|
| id | INT (PK, AUTO_INCREMENT) | ID unik untuk setiap pesan |
| name | VARCHAR(100) | Nama pengirim |
| email | VARCHAR(100) | Email pengirim |
| subject | VARCHAR(200) | Subjek pesan |
| message | TEXT | Isi pesan |
| status | ENUM('unread','read','replied') | Status pesan (default: 'unread') |
| created_at | TIMESTAMP | Waktu pesan dibuat |

## 📁 Files Structure

```
bloomify-website/
├── api/
│   ├── contact.php           # API endpoint untuk submit contact
│   └── admin_contacts.php    # Admin panel untuk lihat pesan
└── contact2.html             # Halaman contact form (sudah terintegrasi)
```

## 🔌 API Endpoints

### POST /api/contact.php
Submit contact form ke database

**Request:**
```json
{
  "name": "Nama Customer",
  "email": "customer@email.com",
  "subject": "Subjek Pesan",
  "message": "Isi pesan lengkap"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.",
  "contact_id": 1
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Error message"
}
```

## 🚀 Usage

### 1. Akses Halaman Contact
```
http://localhost:8000/contact2.html
```

### 2. Akses Admin Panel
```
http://localhost:8000/api/admin_contacts.php
```

### 3. Test API dengan cURL
```bash
curl -X POST http://localhost:8000/api/contact.php \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Test User",
    "email":"test@example.com",
    "subject":"Test Subject",
    "message":"This is a test message"
  }'
```

## ⚙️ Features

### Customer Features (contact2.html):
- ✅ Form validation (client-side)
- ✅ Loading state saat submit
- ✅ Success/error notifications
- ✅ Auto-reset form setelah berhasil
- ✅ Responsive design
- ✅ Terhubung ke database

### Admin Features (admin_contacts.php):
- ✅ Lihat semua pesan
- ✅ Filter by status
- ✅ Update status (unread/read/replied)
- ✅ Delete pesan
- ✅ View detail pesan (modal)
- ✅ Statistik pesan
- ✅ Responsive table

## 🎨 Status Types

| Status | Color | Description |
|--------|-------|-------------|
| `unread` | Yellow | Pesan belum dibaca |
| `read` | Blue | Pesan sudah dibaca |
| `replied` | Green | Sudah dibalas |

## 🔒 Security Features

- ✅ PDO prepared statements (prevent SQL injection)
- ✅ Input sanitization
- ✅ Email validation
- ✅ CORS headers
- ✅ Error handling
- ✅ XSS protection (htmlspecialchars)

## 📊 Database Query Examples

### View all unread messages:
```sql
SELECT * FROM contacts WHERE status = 'unread' ORDER BY created_at DESC;
```

### Count messages by status:
```sql
SELECT status, COUNT(*) as total 
FROM contacts 
GROUP BY status;
```

### View recent messages (last 10):
```sql
SELECT * FROM contacts 
ORDER BY created_at DESC 
LIMIT 10;
```

### Search messages:
```sql
SELECT * FROM contacts 
WHERE name LIKE '%keyword%' 
   OR email LIKE '%keyword%' 
   OR subject LIKE '%keyword%'
   OR message LIKE '%keyword%';
```

## 🧪 Testing

1. **Test Contact Form:**
   - Buka `http://localhost:8000/contact2.html`
   - Isi form lengkap
   - Klik "Kirim Pesan"
   - Cek notifikasi sukses
   - Verifikasi di admin panel

2. **Test Admin Panel:**
   - Buka `http://localhost:8000/api/admin_contacts.php`
   - Lihat daftar pesan
   - Update status pesan
   - View detail pesan
   - Delete pesan (optional)

3. **Test API Directly:**
   ```bash
   curl -X POST http://localhost:8000/api/contact.php \
     -H "Content-Type: application/json" \
     -d '{"name":"Test","email":"test@test.com","subject":"Test","message":"Test message"}'
   ```

## 📝 Notes

- Database sudah dibuat: `contacts` table di database `user_db`
- Server PHP berjalan di `localhost:8000`
- MySQL berjalan di localhost (default port 3306)
- Admin panel tidak memerlukan autentikasi (untuk development)
- Untuk production, tambahkan authentication di admin panel

## 🐛 Troubleshooting

### Error: "Koneksi database gagal"
- Pastikan MySQL sudah running: `brew services start mysql`
- Cek kredensial database di `api/contact.php`

### Error: "Table 'contacts' doesn't exist"
- Run query untuk membuat table (sudah dibuat sebelumnya)
- Atau cek dengan: `mysql -u root user_db -e "SHOW TABLES;"`

### Form tidak submit
- Buka browser console (F12) untuk lihat error
- Pastikan API endpoint accessible
- Cek network tab untuk response error

## 🎯 Next Steps (Optional)

1. Tambah email notification saat ada pesan baru
2. Tambah authentication untuk admin panel
3. Tambah pagination untuk daftar pesan
4. Tambah filter & search functionality
5. Export pesan ke CSV/Excel
6. Auto-reply email feature

---

✅ **System Ready!** Contact form sudah terhubung ke database dan siap digunakan.
