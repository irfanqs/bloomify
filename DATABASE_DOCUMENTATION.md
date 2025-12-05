# 📊 Bloomify Database - Complete Documentation

## 📋 Database Overview

**Database Name:** `user_db`  
**Type:** MySQL/MariaDB  
**Charset:** utf8mb4  
**Character Set Collation:** utf8mb4_unicode_ci

---

## 🔐 Authentication Setup

### Users Table
Main authentication table with bcrypt password hashing.

**Table:** `users`

| Column | Type | Notes |
|--------|------|-------|
| id | INT | Auto-increment Primary Key |
| name | VARCHAR(100) | User's full name |
| email | VARCHAR(100) | UNIQUE - Login identifier |
| password | VARCHAR(255) | Bcrypt hashed password |
| created_at | TIMESTAMP | Account creation time |
| updated_at | TIMESTAMP | Last update time |

### Test Accounts

| Email | Password | Role |
|-------|----------|------|
| test@example.com | password123 | Test User |
| admin@bloomify.com | password123 | Admin |
| budi@example.com | password123 | Customer |

**Password Hash:** All passwords are hashed using bcrypt (PHP's `password_hash()`)

---

## 📝 Database Tables

### 1. **users** (Authentication)
- Main user authentication table
- Password security: Bcrypt hashing
- API endpoint: `api/auth.php`

### 2. **contacts** (Contact Form Submissions)
- Contact form inquiries
- Status: `unread`, `read`, `replied`
- Admin panel: `api/admin_contacts.php`

### 3. **categories**
- Product categories
- Active/inactive toggle
- Supports icon class and display order

### 4. **orders**
- Customer orders
- Status: pending, processing, completed
- Includes shipping and payment info

### 5. **order_items**
- Line items for each order
- Product details and quantity
- Calculated totals

### 6. **order_status_history**
- Order status change history
- Audit trail for order processing

### 7. **carts**
- Shopping cart items
- User-specific carts
- Session-based carts

### 8. **newsletter_subscribers**
- Email subscribers list
- Status tracking
- Subscribe/unsubscribe management

### 9. **branches**
- Store branch locations
- Geographic coordinates (lat/lng)
- Contact information

### 10. **branches** (Note: Different from above based on actual schema)
- Courier information
- Vehicle tracking
- Rating system

### Other Tables
- `educations` - Educational content
- `education_product` - Education-Product relationship
- `greeting_cards` - Greeting card products
- `contact_messages` - Alternative contact storage
- `user_form` - Legacy user table

---

## 🔌 API Endpoints

### Authentication API
**Location:** `api/auth.php`

#### Register
```json
POST /api/auth.php
{
  "action": "register",
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Registrasi berhasil! Selamat datang, John Doe",
  "user": {
    "id": 4,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Login
```json
POST /api/auth.php
{
  "action": "login",
  "email": "test@example.com",
  "password": "password123"
}
```

#### Logout
```json
POST /api/auth.php
{
  "action": "logout"
}
```

#### Check Session
```json
POST /api/auth.php
{
  "action": "check_session"
}
```

### Contact API
**Location:** `api/contact.php`

```json
POST /api/contact.php
{
  "name": "Ahmad Rozi",
  "email": "ahmad@example.com",
  "subject": "Pertanyaan produk",
  "message": "Saya ingin tahu harga untuk 50 rangkaian bunga"
}
```

### Admin Contact Panel
**Location:** `api/admin_contacts.php`

- View all contact messages
- Update message status
- Delete messages
- Get statistics

---

## 🚀 Quick Start Guide

### 1. Import Database

**Full Database with Schema:**
```bash
mysql -u root < database_complete_backup.sql
```

**Schema Only (if DB exists):**
```bash
mysql -u root < user_db_full.sql
```

**Seed Data Only:**
```bash
mysql -u root < user_db_seed_data.sql
```

### 2. Test Authentication

```bash
# Register new user
curl -X POST http://localhost:8000/api/auth.php \
  -H "Content-Type: application/json" \
  -d '{
    "action": "register",
    "name": "Test User",
    "email": "newuser@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'

# Login
curl -X POST http://localhost:8000/api/auth.php \
  -H "Content-Type: application/json" \
  -d '{
    "action": "login",
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 3. Frontend Integration

**In home_page.html:**
- Auth system uses `BloomifyAuth` object
- Automatically syncs with `api/auth.php`
- User data stored in localStorage
- Session validation on page load

---

## 📊 Database Statistics

Current data sample:
- **Users:** 3
- **Contacts:** 20
- **Newsletter Subscribers:** 22
- **Branches:** 3
- **Orders:** Sample data available

---

## 🔒 Security Features

1. **Password Hashing:** Bcrypt (PHP's `password_hash()`)
2. **Prepared Statements:** PDO parameterized queries
3. **Input Validation:** Server-side validation for all inputs
4. **Email Uniqueness:** Unique constraint on email field
5. **CSRF Protection:** Can be added to API endpoints
6. **Session Management:** Server-side session validation

---

## ⚙️ Configuration

**Database Connection Details:**
```php
$host = 'localhost';
$dbname = 'user_db';
$username = 'root';
$password = '';
```

**API Configuration:**
- Location: `api/auth.php`, `api/contact.php`
- Method: POST
- Content-Type: application/json
- Response Format: JSON

---

## 🛠️ Maintenance

### Backup Database
```bash
mysqldump -u root --single-transaction user_db > backup.sql
```

### Restore Database
```bash
mysql -u root user_db < backup.sql
```

### Check Database Status
```bash
mysql -u root user_db -e "SELECT COUNT(*) as total_users FROM users;"
```

### Export Table Structure Only
```bash
mysqldump -u root --no-data user_db > schema_only.sql
```

### Export With Data
```bash
mysqldump -u root --single-transaction user_db > full_backup.sql
```

---

## 📝 Notes

- All timestamps use `CURRENT_TIMESTAMP` for automatic date tracking
- Email addresses are case-insensitive (stored in lowercase recommended)
- Passwords should never be logged or displayed
- Always use HTTPS for production
- Session data syncs between server and localStorage

---

## 🐛 Troubleshooting

**Problem:** "Access denied for user 'root'@'localhost'"
- Solution: Check MySQL credentials in API files

**Problem:** "SQLSTATE[HY000]: General error: 1030 Got error"
- Solution: Check database disk space and permissions

**Problem:** "Email already registered"
- Solution: Use unique email for registration

**Problem:** "Password incorrect"
- Solution: Ensure password_verify() is working with bcrypt hash

---

## 📞 Support

For issues or questions about the database setup, check:
1. `api/auth.php` - Authentication endpoint
2. `api/contact.php` - Contact form endpoint
3. `home_page.html` - Frontend integration
4. Browser console for error messages

---

**Last Updated:** December 5, 2025  
**Database Version:** 1.0  
**Documentation Version:** 1.0
