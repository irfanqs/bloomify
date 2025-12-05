-- MySQL dump 10.13  Distrib 9.5.0, for macos15.7 (arm64)
--
-- Host: localhost    Database: user_db
-- ------------------------------------------------------
-- Server version	9.5.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
SET @MYSQLDUMP_TEMP_LOG_BIN = @@SESSION.SQL_LOG_BIN;
SET @@SESSION.SQL_LOG_BIN= 0;

--
-- GTID state at the beginning of the backup 
--

SET @@GLOBAL.GTID_PURGED=/*!80000 '+'*/ 'b5ee1988-cf52-11f0-a33a-28f553bfc59e:1-163';

--
-- Table structure for table `branches`
--

DROP TABLE IF EXISTS `branches`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `branches` (
  `id` int NOT NULL,
  `name` varchar(255) NOT NULL,
  `address` text NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `lat` decimal(10,8) DEFAULT NULL,
  `lng` decimal(11,8) DEFAULT NULL,
  `manager_id` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `branches`
--

LOCK TABLES `branches` WRITE;
/*!40000 ALTER TABLE `branches` DISABLE KEYS */;
INSERT INTO `branches` VALUES (0,'Bloomify Ubud','Jl. Raya Ubud, Bali','0361-123456','ubud@bloomify.com',-8.50738900,115.26292100,NULL,'2025-12-05 10:21:59'),(0,'Bloomify Jakarta','Jl. Senayan, Jakarta Selatan','021-987654','jakarta@bloomify.com',-6.22639000,106.77466600,NULL,'2025-12-05 10:21:59'),(0,'Bloomify Surabaya','Jl. Pemuda, Surabaya','031-654321','surabaya@bloomify.com',-7.25044500,112.76884500,NULL,'2025-12-05 10:21:59'),(0,'Bloomify Ubud','Jl. Raya Ubud, Bali','0361-123456','ubud@bloomify.com',-8.50738900,115.26292100,NULL,'2025-12-05 10:23:14'),(0,'Bloomify Jakarta','Jl. Senayan, Jakarta Selatan','021-987654','jakarta@bloomify.com',-6.22639000,106.77466600,NULL,'2025-12-05 10:23:14'),(0,'Bloomify Surabaya','Jl. Pemuda, Surabaya','031-654321','surabaya@bloomify.com',-7.25044500,112.76884500,NULL,'2025-12-05 10:23:14'),(1,'Bloomify Ubud','Jl. Raya Ubud, Bali','0361-123456','ubud@bloomify.com',-8.50738900,115.26292100,NULL,'2025-12-05 10:23:41'),(2,'Bloomify Jakarta','Jl. Senayan, Jakarta Selatan','021-987654','jakarta@bloomify.com',-6.22639000,106.77466600,NULL,'2025-12-05 10:23:41'),(3,'Bloomify Surabaya','Jl. Pemuda, Surabaya','031-654321','surabaya@bloomify.com',-7.25044500,112.76884500,NULL,'2025-12-05 10:23:41');
/*!40000 ALTER TABLE `branches` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `carts`
--

DROP TABLE IF EXISTS `carts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `carts` (
  `id` int NOT NULL,
  `user_id` int DEFAULT NULL,
  `session_id` varchar(100) DEFAULT NULL,
  `product_id` int NOT NULL,
  `variant_id` int DEFAULT NULL,
  `quantity` int NOT NULL DEFAULT '1',
  `added_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carts`
--

LOCK TABLES `carts` WRITE;
/*!40000 ALTER TABLE `carts` DISABLE KEYS */;
/*!40000 ALTER TABLE `carts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `id` int NOT NULL,
  `name` varchar(50) NOT NULL,
  `slug` varchar(50) NOT NULL,
  `description` text,
  `icon_class` varchar(50) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `display_order` int DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categories`
--

LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` VALUES (0,'Buket Bunga','buket-bunga','Koleksi buket bunga pilihan',NULL,1,0),(0,'Rangkaian Premium','rangkaian-premium','Rangkaian bunga premium untuk acara special',NULL,1,0),(0,'Aromaterapi','aromaterapi','Produk aromaterapi dan kesehatan',NULL,1,0),(0,'Kesehatan','kesehatan','Produk kesehatan dan wellness',NULL,1,0),(0,'Buket Bunga','buket-bunga','Koleksi buket bunga pilihan',NULL,1,0),(0,'Rangkaian Premium','rangkaian-premium','Rangkaian bunga premium untuk acara special',NULL,1,0),(0,'Aromaterapi','aromaterapi','Produk aromaterapi dan kesehatan',NULL,1,0),(0,'Kesehatan','kesehatan','Produk kesehatan dan wellness',NULL,1,0),(0,'Buket Bunga','buket-bunga','Koleksi buket bunga pilihan',NULL,1,0),(0,'Rangkaian Premium','rangkaian-premium','Rangkaian bunga premium untuk acara special',NULL,1,0),(0,'Aromaterapi','aromaterapi','Produk aromaterapi dan kesehatan',NULL,1,0),(0,'Kesehatan','kesehatan','Produk kesehatan dan wellness',NULL,1,0),(0,'Buket Bunga','buket-bunga','Koleksi buket bunga pilihan',NULL,1,0),(0,'Rangkaian Premium','rangkaian-premium','Rangkaian bunga premium untuk acara special',NULL,1,0),(0,'Aromaterapi','aromaterapi','Produk aromaterapi dan kesehatan',NULL,1,0),(0,'Kesehatan','kesehatan','Produk kesehatan dan wellness',NULL,1,0),(0,'Buket Bunga','buket-bunga','Koleksi buket bunga pilihan',NULL,1,0),(0,'Rangkaian Premium','rangkaian-premium','Rangkaian bunga premium untuk acara special',NULL,1,0),(0,'Aromaterapi','aromaterapi','Produk aromaterapi dan kesehatan',NULL,1,0),(0,'Kesehatan','kesehatan','Produk kesehatan dan wellness',NULL,1,0);
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `contact_messages`
--

DROP TABLE IF EXISTS `contact_messages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `contact_messages` (
  `id` int NOT NULL,
  `user_id` int DEFAULT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `subject` varchar(150) DEFAULT NULL,
  `message` text NOT NULL,
  `status` enum('pending','read','replied') DEFAULT 'pending',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `contact_messages`
--

LOCK TABLES `contact_messages` WRITE;
/*!40000 ALTER TABLE `contact_messages` DISABLE KEYS */;
/*!40000 ALTER TABLE `contact_messages` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `contacts`
--

DROP TABLE IF EXISTS `contacts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `contacts` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `subject` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL,
  `message` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('unread','read','replied') COLLATE utf8mb4_unicode_ci DEFAULT 'unread',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_status` (`status`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `contacts`
--

LOCK TABLES `contacts` WRITE;
/*!40000 ALTER TABLE `contacts` DISABLE KEYS */;
INSERT INTO `contacts` VALUES (1,'Test User','test@example.com','Test Subject','This is a test message','unread','2025-12-05 06:40:57'),(2,'irfan','irfan@irfan.com','test','test123','unread','2025-12-05 06:43:37'),(3,'Ahmad Rozi','ahmad@example.com','Pertanyaan tentang produk','Saya ingin tahu lebih banyak tentang rangkaian bunga custom Anda.','read','2025-12-05 10:21:43'),(4,'Siti Nurhaliza','siti@example.com','Pengiriman ke Bali','Apakah bisa mengirim ke Ubud? Berapa biaya pengirimannya?','unread','2025-12-05 10:21:43'),(5,'Rinto Harahap','rinto@example.com','Keluhan kualitas produk','Bunga yang diterima kurang segar, ingin refund.','replied','2025-12-05 10:21:43'),(6,'Ahmad Rozi','ahmad@example.com','Pertanyaan tentang produk','Saya ingin tahu lebih banyak tentang rangkaian bunga custom Anda.','read','2025-12-05 10:21:59'),(7,'Siti Nurhaliza','siti@example.com','Pengiriman ke Bali','Apakah bisa mengirim ke Ubud? Berapa biaya pengirimannya?','unread','2025-12-05 10:21:59'),(8,'Rinto Harahap','rinto@example.com','Keluhan kualitas produk','Bunga yang diterima kurang segar, ingin refund.','replied','2025-12-05 10:21:59'),(9,'Ahmad Rozi','ahmad@example.com','Pertanyaan tentang produk','Saya ingin tahu lebih banyak tentang rangkaian bunga custom Anda.','read','2025-12-05 10:23:14'),(10,'Siti Nurhaliza','siti@example.com','Pengiriman ke Bali','Apakah bisa mengirim ke Ubud? Berapa biaya pengirimannya?','unread','2025-12-05 10:23:14'),(11,'Rinto Harahap','rinto@example.com','Keluhan kualitas produk','Bunga yang diterima kurang segar, ingin refund.','replied','2025-12-05 10:23:14'),(12,'Ahmad Rozi','ahmad@example.com','Pertanyaan tentang produk','Saya ingin tahu lebih banyak tentang rangkaian bunga custom Anda.','read','2025-12-05 10:23:41'),(13,'Siti Nurhaliza','siti@example.com','Pengiriman ke Bali','Apakah bisa mengirim ke Ubud? Berapa biaya pengirimannya?','unread','2025-12-05 10:23:41'),(14,'Rinto Harahap','rinto@example.com','Keluhan kualitas produk','Bunga yang diterima kurang segar, ingin refund.','replied','2025-12-05 10:23:41'),(15,'Ahmad Rozi','ahmad@example.com','Pertanyaan tentang produk','Saya ingin tahu lebih banyak tentang rangkaian bunga custom Anda.','read','2025-12-05 10:23:57'),(16,'Siti Nurhaliza','siti@example.com','Pengiriman ke Bali','Apakah bisa mengirim ke Ubud? Berapa biaya pengirimannya?','unread','2025-12-05 10:23:57'),(17,'Rinto Harahap','rinto@example.com','Keluhan kualitas produk','Bunga yang diterima kurang segar, ingin refund.','replied','2025-12-05 10:23:57'),(18,'Ahmad Rozi','ahmad@example.com','Pertanyaan tentang produk','Saya ingin tahu lebih banyak tentang rangkaian bunga custom Anda.','read','2025-12-05 10:24:29'),(19,'Siti Nurhaliza','siti@example.com','Pengiriman ke Bali','Apakah bisa mengirim ke Ubud? Berapa biaya pengirimannya?','unread','2025-12-05 10:24:29'),(20,'Rinto Harahap','rinto@example.com','Keluhan kualitas produk','Bunga yang diterima kurang segar, ingin refund.','replied','2025-12-05 10:24:29');
/*!40000 ALTER TABLE `contacts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `couriers`
--

DROP TABLE IF EXISTS `couriers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `couriers` (
  `id` int NOT NULL,
  `user_id` int NOT NULL,
  `vehicle_type` enum('motorcycle','car','van','truck') NOT NULL,
  `vehicle_plate` varchar(20) DEFAULT NULL,
  `license_number` varchar(50) DEFAULT NULL,
  `status` enum('available','busy','offline','on_break') DEFAULT 'available',
  `current_lat` decimal(10,8) DEFAULT NULL,
  `current_lng` decimal(11,8) DEFAULT NULL,
  `rating` decimal(3,2) DEFAULT '0.00',
  `total_deliveries` int DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `couriers`
--

LOCK TABLES `couriers` WRITE;
/*!40000 ALTER TABLE `couriers` DISABLE KEYS */;
/*!40000 ALTER TABLE `couriers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `education_product`
--

DROP TABLE IF EXISTS `education_product`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `education_product` (
  `id` int NOT NULL,
  `education_id` int NOT NULL,
  `product_id` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `education_product`
--

LOCK TABLES `education_product` WRITE;
/*!40000 ALTER TABLE `education_product` DISABLE KEYS */;
/*!40000 ALTER TABLE `education_product` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `educations`
--

DROP TABLE IF EXISTS `educations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `educations` (
  `id` int NOT NULL,
  `title` varchar(200) NOT NULL,
  `content` text NOT NULL,
  `mood_type` varchar(100) DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `educations`
--

LOCK TABLES `educations` WRITE;
/*!40000 ALTER TABLE `educations` DISABLE KEYS */;
/*!40000 ALTER TABLE `educations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `greeting_cards`
--

DROP TABLE IF EXISTS `greeting_cards`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `greeting_cards` (
  `id` int NOT NULL AUTO_INCREMENT,
  `sender_name` varchar(100) DEFAULT NULL,
  `recipient_name` varchar(100) DEFAULT NULL,
  `message` text,
  `language` varchar(10) DEFAULT 'id',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `greeting_cards`
--

LOCK TABLES `greeting_cards` WRITE;
/*!40000 ALTER TABLE `greeting_cards` DISABLE KEYS */;
INSERT INTO `greeting_cards` VALUES (1,'Budi Santoso','Sari Dewi','Selamat ulang tahun!','id','2025-12-05 01:43:49'),(2,'Andi Wijaya','Lina Hartati','Happy anniversary!','id','2025-12-05 01:43:49');
/*!40000 ALTER TABLE `greeting_cards` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `newsletter_subscribers`
--

DROP TABLE IF EXISTS `newsletter_subscribers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `newsletter_subscribers` (
  `id` int NOT NULL AUTO_INCREMENT,
  `email` varchar(150) NOT NULL,
  `subscribed_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `status` enum('active','unsubscribed') DEFAULT 'active',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `newsletter_subscribers`
--

LOCK TABLES `newsletter_subscribers` WRITE;
/*!40000 ALTER TABLE `newsletter_subscribers` DISABLE KEYS */;
INSERT INTO `newsletter_subscribers` VALUES (1,'test456@test.com','2025-12-05 05:00:21','active'),(2,'irfan@irfan.com','2025-12-05 05:19:42','active'),(3,'test@bloomify.com','2025-12-05 05:58:32','active'),(4,'irfan@qobus.com','2025-12-05 06:22:39','active'),(5,'subscriber1@example.com','2025-12-05 10:21:43','active'),(6,'subscriber2@example.com','2025-12-05 10:21:43','active'),(7,'subscriber3@example.com','2025-12-05 10:21:43','active'),(8,'subscriber1@example.com','2025-12-05 10:21:59','active'),(9,'subscriber2@example.com','2025-12-05 10:21:59','active'),(10,'subscriber3@example.com','2025-12-05 10:21:59','active'),(11,'subscriber1@example.com','2025-12-05 10:23:14','active'),(12,'subscriber2@example.com','2025-12-05 10:23:14','active'),(13,'subscriber3@example.com','2025-12-05 10:23:14','active'),(14,'subscriber1@example.com','2025-12-05 10:23:41','active'),(15,'subscriber2@example.com','2025-12-05 10:23:41','active'),(16,'subscriber3@example.com','2025-12-05 10:23:41','active'),(17,'subscriber1@example.com','2025-12-05 10:23:57','active'),(18,'subscriber2@example.com','2025-12-05 10:23:57','active'),(19,'subscriber3@example.com','2025-12-05 10:23:57','active'),(20,'subscriber1@example.com','2025-12-05 10:24:29','active'),(21,'subscriber2@example.com','2025-12-05 10:24:29','active'),(22,'subscriber3@example.com','2025-12-05 10:24:29','active');
/*!40000 ALTER TABLE `newsletter_subscribers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `order_items`
--

DROP TABLE IF EXISTS `order_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `order_items` (
  `id` int NOT NULL AUTO_INCREMENT,
  `order_id` int NOT NULL,
  `product_name` varchar(200) NOT NULL,
  `product_price` decimal(10,2) NOT NULL,
  `quantity` int NOT NULL DEFAULT '1',
  `item_total` decimal(10,2) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `order_id` (`order_id`),
  CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order_items`
--

LOCK TABLES `order_items` WRITE;
/*!40000 ALTER TABLE `order_items` DISABLE KEYS */;
INSERT INTO `order_items` VALUES (1,1,'Test Product',50000.00,2,100000.00,'2025-12-05 05:41:01'),(2,2,'Buket Mawar Romantis',250000.00,2,500000.00,'2025-12-05 06:24:19'),(3,2,'Bunga Lili Elegan',180000.00,1,180000.00,'2025-12-05 06:24:19');
/*!40000 ALTER TABLE `order_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `order_status_history`
--

DROP TABLE IF EXISTS `order_status_history`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `order_status_history` (
  `id` int NOT NULL AUTO_INCREMENT,
  `order_id` int NOT NULL,
  `status` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `created_by` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT 'system',
  PRIMARY KEY (`id`),
  KEY `idx_order_id` (`order_id`),
  CONSTRAINT `order_status_history_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order_status_history`
--

LOCK TABLES `order_status_history` WRITE;
/*!40000 ALTER TABLE `order_status_history` DISABLE KEYS */;
INSERT INTO `order_status_history` VALUES (1,1,'pending','Order created','2025-12-05 05:41:01','guest'),(2,2,'pending','Order created','2025-12-05 06:24:19','guest');
/*!40000 ALTER TABLE `order_status_history` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `orders`
--

DROP TABLE IF EXISTS `orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `orders` (
  `id` int NOT NULL AUTO_INCREMENT,
  `order_number` varchar(50) DEFAULT NULL,
  `customer_name` varchar(100) DEFAULT NULL,
  `customer_phone` varchar(20) DEFAULT NULL,
  `customer_email` varchar(100) DEFAULT NULL,
  `shipping_address` text,
  `shipping_city` varchar(100) DEFAULT NULL,
  `shipping_postal_code` varchar(20) DEFAULT NULL,
  `total_amount` decimal(10,2) DEFAULT NULL,
  `notes` text,
  `payment_method` varchar(50) DEFAULT NULL,
  `subtotal` decimal(10,2) DEFAULT '0.00',
  `shipping_cost` decimal(10,2) DEFAULT '0.00',
  `discount` decimal(10,2) DEFAULT '0.00',
  `status` varchar(20) DEFAULT 'pending',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `orders`
--

LOCK TABLES `orders` WRITE;
/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
INSERT INTO `orders` VALUES (1,'ORD-20251205-57645','Test User','08123456789','test@example.com','Jl. Test No. 123','Jakarta','12345',115000.00,NULL,'transfer',100000.00,15000.00,0.00,'pending','2025-12-05 05:41:01'),(2,'ORD-20251205-09118','irfan','812837128','irfan@irfan.com','joansdjanefiae','semarang','9812372',695000.00,NULL,'transfer',680000.00,15000.00,0.00,'pending','2025-12-05 06:24:19');
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_form`
--

DROP TABLE IF EXISTS `user_form`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_form` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `user_type` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_form`
--

LOCK TABLES `user_form` WRITE;
/*!40000 ALTER TABLE `user_form` DISABLE KEYS */;
INSERT INTO `user_form` VALUES (1,'Admin Bloomify','admin@bloomify.com','$2y$12$AJRJknwwIuc0adbeVxwy2OKNFlQglVLvG99Lgft9nCkkDF0QSIdoe','admin'),(2,'Test User','user@bloomify.com','$2y$12$3p076nwQ/q5mE9t/N7mGT.871kdN.cP2XhV7SdzJlPCic7EFszd9O','user');
/*!40000 ALTER TABLE `user_form` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  KEY `idx_email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Test User','test@example.com','$2y$12$LEP/nki10fWOxaI9EO/XcevxL8qVfVWC86QrwxN/oyaWhhzxNJpoK','2025-12-05 07:10:43','2025-12-05 07:10:43'),(5,'Admin Bloomify','admin@bloomify.com','$2y$10$CvgLI.yR3RgEo9iqeAQJ6ucv4Q7tFSN4d3TvPqKVlVVuqOxBpYsG.','2025-12-05 10:21:43','2025-12-05 10:21:43'),(6,'Budi Santoso','budi@example.com','$2y$10$CvgLI.yR3RgEo9iqeAQJ6ucv4Q7tFSN4d3TvPqKVlVVuqOxBpYsG.','2025-12-05 10:21:43','2025-12-05 10:21:43');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
SET @@SESSION.SQL_LOG_BIN = @MYSQLDUMP_TEMP_LOG_BIN;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-12-05 17:24:33
