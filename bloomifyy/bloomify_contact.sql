-- Buat database
CREATE DATABASE IF NOT EXISTS bloomify_db;
USE bloomify_db;

-- Hanya tabel contacts (untuk halaman contact saja)
CREATE TABLE contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    subject VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    status ENUM('unread', 'read', 'replied') DEFAULT 'unread',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data untuk testing
INSERT INTO contacts (name, email, subject, message) VALUES 
('Sari Dewi', 'sari@email.com', 'Pertanyaan tentang pengiriman', 'Apakah ada pengiriman hari Minggu?'),
('Budi Santoso', 'budi@email.com', 'Kustomisasi buket', 'Bisakah membuat buket dengan kombinasi warna tertentu?');