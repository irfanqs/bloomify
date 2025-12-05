-- Database: bloomify_aromatherapy
CREATE DATABASE IF NOT EXISTS bloomify_aromatherapy;
USE bloomify_aromatherapy;

-- TABEL PRODUK
CREATE TABLE aromatherapy_products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    product_code VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    price INT NOT NULL,
    category VARCHAR(50) NOT NULL,
    image_url TEXT NOT NULL,
    description TEXT NOT NULL,
    benefits TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- TABEL WISHLIST
CREATE TABLE wishlist (
    id INT PRIMARY KEY AUTO_INCREMENT,
    product_id INT NOT NULL,
    user_session VARCHAR(100) NOT NULL,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES aromatherapy_products(id) ON DELETE CASCADE
);

-- TABEL SHOPPING CART
CREATE TABLE shopping_cart (
    id INT PRIMARY KEY AUTO_INCREMENT,
    product_id INT NOT NULL,
    user_session VARCHAR(100) NOT NULL,
    quantity INT DEFAULT 1,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES aromatherapy_products(id) ON DELETE CASCADE
);

-- Insert 5 produk aromaterapi
INSERT INTO aromatherapy_products (product_code, name, price, category, image_url, description, benefits) VALUES
('AROMA001', 'Lavender Essential', 95000, 'Aromaterapi', 'https://images.unsplash.com/photo-1563305929-9a0422a3a8f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 'Minyak esensial lavender murni untuk aromaterapi dan relaksasi.', '["Relaksasi mendalam", "Meningkatkan kualitas tidur", "Meredakan sakit kepala"]'),
('AROMA002', 'Chamomile Oil', 110000, 'Aromaterapi', 'https://images.unsplash.com/photo-1596207891244-f6a5cbaa7055?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 'Minyak chamomile untuk menenangkan pikiran dan mengurangi ketegangan.', '["Menurunkan ketengangan", "Meredakan kecemasan", "Menenangkan sistem saraf"]'),
('AROMA003', 'Jasmine Essence', 135000, 'Aromaterapi', 'https://images.unsplash.com/photo-1590079663983-9d7d4d0b64a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 'Ekstrak melati murni untuk meningkatkan mood dan energi positif.', '["Meningkatkan energi positif", "Mengurangi depresi", "Meningkatkan kepercayaan diri"]'),
('AROMA004', 'Rose Therapy', 125000, 'Aromaterapi', 'https://images.unsplash.com/photo-1567177662142-20646f9d0dcf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 'Terapi bunga mawar untuk menciptakan suasana romantis dan menenangkan.', '["Menciptakan suasana romantis", "Meredakan stres emosional", "Meningkatkan perasaan bahagia"]'),
('AROMA005', 'Eucalyptus Fresh', 88000, 'Aromaterapi', 'https://images.unsplash.com/photo-1620469724456-7cc0ce6996cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 'Aroma eucalyptus yang menyegarkan untuk membersihkan udara dan pernapasan.', '["Membersihkan udara", "Meningkatkan pernapasan", "Menyegarkan ruangan"]');