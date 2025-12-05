-- Table untuk menyimpan produk Bloomify
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    rekomendasi VARCHAR(100) DEFAULT NULL,
    edukasi VARCHAR(100) DEFAULT NULL,
    price DECIMAL(10, 2) NOT NULL,
    original_price DECIMAL(10, 2) DEFAULT NULL,
    stock_status ENUM('In Stock', 'Low Stock', 'Out of Stock') DEFAULT 'In Stock',
    image_url VARCHAR(500) NOT NULL,
    description TEXT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_category (category),
    INDEX idx_rekomendasi (rekomendasi),
    INDEX idx_edukasi (edukasi),
    INDEX idx_stock_status (stock_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert sample products dari yang hardcoded
INSERT INTO products (name, category, price, original_price, stock_status, image_url, rekomendasi) VALUES
('Buket Mawar Pink Romantis', 'buket', 250000, 300000, 'In Stock', 'image/buket-mawar-merah-romantis (bloomify).jpg', 'valentine'),
('Bunga Lili Elegan', 'potong', 180000, NULL, 'In Stock', 'image/bunga-lili-elegan (bloomify).jpg', NULL),
('Buket Anggrek Bulan Pink', 'buket', 320000, 350000, 'In Stock', 'image/buket-anggrek-bulan-pink (bloomify).jpg', 'pernikahan'),
('Rangkaian Bunga Segar', 'rangkaian', 420000, NULL, 'In Stock', 'image/rangkaian-bunga-segar (bloomify).jpg', 'ulangtahun'),
('Buket Bunga Cute Pink', 'buket', 280000, NULL, 'Low Stock', 'image/buket-bunga-cute-pink (bloomify).jpg', 'wisuda'),
('Bunga Matahari', 'potong', 150000, 180000, 'In Stock', 'image/bunga-matahari (bloomify).jpg', NULL);
