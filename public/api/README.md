# Mohalla Paatshala Donation API

This directory contains the API endpoints for handling donations and payments via Razorpay.

## Setup Instructions

### 1. Install Composer

If you don't have Composer installed, download and install it from [getcomposer.org](https://getcomposer.org/).

### 2. Install Razorpay PHP SDK

In this directory, run:

```bash
composer require razorpay/razorpay:2.*
```

### 3. Configure Database

1. Create a database in MySQL for the donation system
2. Update `config.php` with your database credentials
3. Run the SQL script below to create the necessary tables

### 4. Configure Razorpay

1. Update `config.php` with your Razorpay API keys
2. Set up a webhook in your Razorpay dashboard pointing to `https://mohallapaatshala.org/api/verify-payment.php`
3. Copy the webhook secret to `config.php`

## API Endpoints

- `create-order.php`: Creates a new donation order
- `verify-payment.php`: Webhook to process payment verification
- `test-connection.php`: Tests database connectivity

## Permissions

Make sure the web server has write permissions to the `logs` directory.

## Database Schema

Run this SQL script to create the necessary tables:

```sql
CREATE TABLE `donations` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `amount_paid` decimal(10,2) DEFAULT NULL,
  `address` text NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `tax_deduction` enum('yes','no') DEFAULT 'no',
  `pan_number` varchar(10) DEFAULT NULL,
  `aadhaar_number` varchar(12) DEFAULT NULL,
  `status` enum('initiated','completed','failed') DEFAULT 'initiated',
  `razorpay_order_id` varchar(100) DEFAULT NULL,
  `razorpay_payment_id` varchar(100) DEFAULT NULL,
  `receipt_id` varchar(50) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `payment_date` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_razorpay_order_id` (`razorpay_order_id`),
  KEY `idx_status` (`status`),
  KEY `idx_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
``` 