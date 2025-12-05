-- Migrate hardcoded products from home_page.html to database
-- Run this SQL after copying the images to image/products/ folder

USE user_db;

-- Clear existing sample products if any
TRUNCATE TABLE products;

-- Insert hardcoded products
INSERT INTO products (name, category, rekomendasi, edukasi, price, original_price, stock_status, image_url, description, created_at, updated_at) VALUES
('Buket Mawar Romantis', 'buket', 1, 0, 250000, 300000, 'In Stock', 'image/buket-mawar-romantis (bloomify).jpg', 'Buket mawar merah romantis untuk momen spesial', NOW(), NOW()),
('Bunga Lili Elegan', 'potong', 0, 0, 180000, NULL, 'In Stock', 'image/bunga-lili-elegan (bloomify).jpg', 'Bunga lili segar dan elegan', NOW(), NOW()),
('Bunga Anggrek Bulan', 'hias', 1, 0, 320000, 350000, 'In Stock', 'image/bunga-anggrek-bulan-ungu (bloomify).jpg', 'Tanaman anggrek bulan ungu yang indah', NOW(), NOW()),
('Rangkaian Bunga Segar', 'rangkaian', 0, 0, 420000, NULL, 'In Stock', 'image/rangkaian-bunga-segar (bloomify).jpg', 'Rangkaian bunga segar berbagai warna', NOW(), NOW()),
('Buket Bunga Lembut Elegan', 'buket', 1, 0, 280000, 320000, 'In Stock', 'image/buket-bunga-cute-pink (bloomify).jpg', 'Buket bunga pink yang lembut dan elegan', NOW(), NOW()),
('Bunga Matahari', 'potong', 0, 0, 150000, NULL, 'In Stock', 'image/bunga-matahari (bloomify).jpg', 'Bunga matahari segar yang ceria', NOW(), NOW());

SELECT 'Migration completed! Products inserted:' as status, COUNT(*) as total FROM products;
