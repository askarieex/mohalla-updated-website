-- Create the payment_details table for donation tracking
CREATE TABLE IF NOT EXISTS `payment_details` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `phone no` varchar(20) DEFAULT NULL,
  `adress` text NOT NULL,
  `email` varchar(255) NOT NULL,
  `pan no` varchar(10) DEFAULT NULL,
  `aadhaar no` varchar(12) DEFAULT NULL,
  `status` enum('pending','complete','failed') DEFAULT 'pending',
  `payment_id` varchar(100) DEFAULT NULL,
  `amount` decimal(10,2) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_payment_id` (`payment_id`),
  KEY `idx_status` (`status`),
  KEY `idx_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci; 