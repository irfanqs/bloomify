-- ===========================================
-- Bloomify E-Commerce Database - Seed Data
-- Created: 2025-12-05
-- ===========================================

USE `user_db`;

-- ===========================================
-- SAMPLE DATA - USERS (Main Auth Table)
-- Test Credentials: 
--   Admin: admin@bloomify.com / password123 (redirects to admin.html)
--   User: test@example.com / password123 (goes to profile)
-- ===========================================
INSERT IGNORE INTO `users` (`name`, `email`, `password`, `role`) VALUES
('Test User', 'test@example.com', '$2y$12$nmab3ZmWxBpRXRb68pS6a.iTv5p4u2nRNcDaAiNDVI6iv1INdwVN2', 'customer'),
('Admin Bloomify', 'admin@bloomify.com', '$2y$12$nmab3ZmWxBpRXRb68pS6a.iTv5p4u2nRNcDaAiNDVI6iv1INdwVN2', 'admin'),
('Budi Santoso', 'budi@example.com', '$2y$12$nmab3ZmWxBpRXRb68pS6a.iTv5p4u2nRNcDaAiNDVI6iv1INdwVN2', 'customer');

-- ===========================================
-- SAMPLE DATA - CONTACTS
-- ===========================================
INSERT INTO `contacts` (`name`, `email`, `subject`, `message`, `status`) VALUES
('Ahmad Rozi', 'ahmad@example.com', 'Pertanyaan tentang produk', 'Saya ingin tahu lebih banyak tentang rangkaian bunga custom Anda.', 'read'),
('Siti Nurhaliza', 'siti@example.com', 'Pengiriman ke Bali', 'Apakah bisa mengirim ke Ubud? Berapa biaya pengirimannya?', 'unread'),
('Rinto Harahap', 'rinto@example.com', 'Keluhan kualitas produk', 'Bunga yang diterima kurang segar, ingin refund.', 'replied');

-- ===========================================
-- SAMPLE DATA - NEWSLETTER SUBSCRIBERS
-- ===========================================
INSERT IGNORE INTO `newsletter_subscribers` (`email`, `status`) VALUES
('subscriber1@example.com', 'active'),
('subscriber2@example.com', 'active'),
('subscriber3@example.com', 'active');

-- ===========================================
-- VERIFICATION & SUMMARY
-- ===========================================
SELECT '✓ Seed data loaded successfully!' as status;
SELECT COUNT(*) as total_users FROM users;
SELECT COUNT(*) as total_contacts FROM contacts;
SELECT COUNT(*) as total_subscribers FROM newsletter_subscribers;
