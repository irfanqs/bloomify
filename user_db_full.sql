-- Database: user_db
-- Bloomify E-commerce Database
-- Created: 2025-12-05
-- Description: Complete database with tables and sample data

-- ============================================
-- DATABASE CREATION
-- ============================================
CREATE DATABASE IF NOT EXISTS `user_db`;
USE `user_db`;

-- ============================================
-- TABLE: users
-- Description: User accounts with authentication
-- ============================================
CREATE TABLE IF NOT EXISTS `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL UNIQUE,
  `password` varchar(255) NOT NULL COMMENT 'Hashed with bcrypt',
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLE: contacts
-- Description: Contact form submissions
-- ============================================
CREATE TABLE IF NOT EXISTS `contacts` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `subject` varchar(200) NOT NULL,
  `message` longtext NOT NULL,
  `status` enum('unread','read','replied') DEFAULT 'unread',
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_status` (`status`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLE: categories
-- Description: Product categories
-- ============================================
CREATE TABLE IF NOT EXISTS `categories` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `slug` varchar(100) UNIQUE,
  `description` text,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLE: educations
-- Description: Educational content
-- ============================================
CREATE TABLE IF NOT EXISTS `educations` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(200) NOT NULL,
  `content` longtext,
  `category` varchar(100),
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLE: education_product
-- Description: Educational products
-- ============================================
CREATE TABLE IF NOT EXISTS `education_product` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(200) NOT NULL,
  `description` longtext,
  `category` varchar(100),
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLE: greeting_cards
-- Description: Greeting card products
-- ============================================
CREATE TABLE IF NOT EXISTS `greeting_cards` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(200) NOT NULL,
  `description` text,
  `price` decimal(10,2),
  `image_url` varchar(255),
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLE: orders
-- Description: Customer orders
-- ============================================
CREATE TABLE IF NOT EXISTS `orders` (
  `id` int NOT NULL AUTO_INCREMENT,
  `order_number` varchar(50) UNIQUE,
  `user_id` int,
  `total_amount` decimal(10,2),
  `status` varchar(50) DEFAULT 'pending',
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLE: order_items
-- Description: Items in each order
-- ============================================
CREATE TABLE IF NOT EXISTS `order_items` (
  `id` int NOT NULL AUTO_INCREMENT,
  `order_id` int NOT NULL,
  `product_id` int,
  `quantity` int DEFAULT 1,
  `price` decimal(10,2),
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_order_id` (`order_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLE: order_status_history
-- Description: History of order status changes
-- ============================================
CREATE TABLE IF NOT EXISTS `order_status_history` (
  `id` int NOT NULL AUTO_INCREMENT,
  `order_id` int NOT NULL,
  `status` varchar(50),
  `timestamp` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_order_id` (`order_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLE: carts
-- Description: Shopping carts
-- ============================================
CREATE TABLE IF NOT EXISTS `carts` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int,
  `product_id` int,
  `quantity` int DEFAULT 1,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLE: newsletter_subscribers
-- Description: Newsletter subscriptions
-- ============================================
CREATE TABLE IF NOT EXISTS `newsletter_subscribers` (
  `id` int NOT NULL AUTO_INCREMENT,
  `email` varchar(100) UNIQUE NOT NULL,
  `subscribed_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLE: branches
-- Description: Store branches
-- ============================================
CREATE TABLE IF NOT EXISTS `branches` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `address` text,
  `phone` varchar(20),
  `city` varchar(50),
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLE: couriers
-- Description: Shipping courier services
-- ============================================
CREATE TABLE IF NOT EXISTS `couriers` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `code` varchar(20),
  `phone` varchar(20),
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLE: contact_messages (Alternative table)
-- Description: Alternative contact message storage
-- ============================================
CREATE TABLE IF NOT EXISTS `contact_messages` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `message` longtext NOT NULL,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLE: user_form (Legacy table)
-- Description: Legacy user storage
-- ============================================
CREATE TABLE IF NOT EXISTS `user_form` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL UNIQUE,
  `password` varchar(255) NOT NULL,
  `user_type` varchar(50) DEFAULT 'user',
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- SAMPLE DATA - USERS
-- ============================================
INSERT IGNORE INTO `users` (`name`, `email`, `password`, `created_at`) VALUES
('Test User', 'test@example.com', '$2y$10$CvgLI.yR3RgEo9iqeAQJ6ucv4Q7tFSN4d3TvPqKVlVVuqOxBpYsG.', NOW()),
('Admin Bloomify', 'admin@bloomify.com', '$2y$10$CvgLI.yR3RgEo9iqeAQJ6ucv4Q7tFSN4d3TvPqKVlVVuqOxBpYsG.', NOW()),
('Budi Santoso', 'budi@example.com', '$2y$10$CvgLI.yR3RgEo9iqeAQJ6ucv4Q7tFSN4d3TvPqKVlVVuqOxBpYsG.', NOW());

-- ============================================
-- SAMPLE DATA - CONTACTS
-- ============================================
INSERT INTO `contacts` (`name`, `email`, `subject`, `message`, `status`, `created_at`) VALUES
('Ahmad Rozi', 'ahmad@example.com', 'Pertanyaan tentang produk', 'Saya ingin tahu lebih banyak tentang rangkaian bunga custom Anda.', 'read', NOW()),
('Siti Nurhaliza', 'siti@example.com', 'Pengiriman ke Bali', 'Apakah bisa mengirim ke Ubud? Berapa biaya pengirimannya?', 'unread', NOW()),
('Rinto Harahap', 'rinto@example.com', 'Keluhan kualitas produk', 'Bunga yang diterima kurang segar, ingin refund.', 'replied', NOW());

-- ============================================
-- SAMPLE DATA - CATEGORIES
-- ============================================
INSERT IGNORE INTO `categories` (`name`, `slug`, `description`) VALUES
('Buket Bunga', 'buket-bunga', 'Koleksi buket bunga pilihan'),
('Rangkaian Premium', 'rangkaian-premium', 'Rangkaian bunga premium untuk acara special'),
('Aromaterapi', 'aromaterapi', 'Produk aromaterapi dan kesehatan'),
('Kesehatan', 'kesehatan', 'Produk kesehatan dan wellness');

-- ============================================
-- SAMPLE DATA - NEWSLETTER SUBSCRIBERS
-- ============================================
INSERT IGNORE INTO `newsletter_subscribers` (`email`, `subscribed_at`) VALUES
('subscriber1@example.com', NOW()),
('subscriber2@example.com', NOW()),
('subscriber3@example.com', NOW());

-- ============================================
-- SAMPLE DATA - BRANCHES
-- ============================================
INSERT IGNORE INTO `branches` (`name`, `address`, `phone`, `email`, `lat`, `lng`) VALUES
('Bloomify Ubud', 'Jl. Raya Ubud, Bali', '0361-123456', 'ubud@bloomify.com', -8.507389, 115.262921),
('Bloomify Jakarta', 'Jl. Senayan, Jakarta Selatan', '021-987654', 'jakarta@bloomify.com', -6.226390, 106.774666),
('Bloomify Surabaya', 'Jl. Pemuda, Surabaya', '031-654321', 'surabaya@bloomify.com', -7.250445, 112.768845);

-- ============================================
-- SAMPLE DATA - COURIERS
-- ============================================
INSERT IGNORE INTO `couriers` (`name`, `code`, `phone`) VALUES
('JNE', 'JNE', '1500015'),
('Pos Indonesia', 'POS', '1300300'),
('Tiki', 'TIKI', '1500100'),
('Grab Express', 'GRAB', '0274-374746');

-- ============================================
-- INDEX OPTIMIZATION
-- ============================================
ALTER TABLE `orders` ADD CONSTRAINT `fk_orders_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;
ALTER TABLE `order_items` ADD CONSTRAINT `fk_order_items` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE;
ALTER TABLE `order_status_history` ADD CONSTRAINT `fk_order_history` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE;
ALTER TABLE `carts` ADD CONSTRAINT `fk_carts_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

-- ============================================
-- VERIFICATION
-- ============================================
-- Check if all tables were created
SELECT 'Database setup completed successfully!' as status;
SELECT COUNT(*) as total_users FROM users;
SELECT COUNT(*) as total_contacts FROM contacts;
