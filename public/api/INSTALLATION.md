# Mohalla Paatshala Donation API - Shared Hosting Installation Guide

This guide will help you set up the donation system on shared hosting where you might not have direct access to Composer or command-line tools.

## 1. Database Setup

1. **Create Database Table**
   - Log in to your hosting control panel (cPanel, Plesk, etc.)
   - Access the MySQL/MariaDB database manager (usually phpMyAdmin)
   - Select your database `u280927838_mohalla`
   - Run the following SQL to create the donations table:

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

## 2. Install Razorpay PHP SDK Manually

Since you're on shared hosting without direct Composer access, follow these steps:

1. **Download the SDK**
   - Go to https://github.com/razorpay/razorpay-php/releases
   - Download the latest release zip file (e.g., `razorpay-php-2.8.7.zip`)

2. **Extract and Upload**
   - Extract the zip file on your local computer
   - Create a folder named `razorpay-php` inside `public/api/vendor/`
   - Upload all files from the extracted folder to this directory

## 3. Configure Razorpay

1. **Update API Keys**
   - The Razorpay Live API key `rzp_live_DbvUAjEWa4CsZc` has been configured in `config.php`
   - You need to add your Razorpay secret key to `config.php`:
     - Log in to your Razorpay dashboard
     - Go to Settings → API Keys
     - Copy your live secret key
     - Replace `YOUR_KEY_SECRET` in `config.php` with your actual secret key

2. **Set Up Webhook** (Optional but recommended)
   - Log in to Razorpay Dashboard
   - Go to Settings → Webhooks
   - Add a new webhook with URL: `https://mohallapaatshala.org/api/verify-payment.php`
   - Select events: `payment.authorized`, `payment.failed`
   - Create a webhook secret and add it to `config.php` replacing `YOUR_WEBHOOK_SECRET`

## 4. Upload Files to Server

1. **Create Directory Structure**
   - Create a folder named `api` in your website's public directory (e.g., `public_html/api/`)
   
2. **Upload Files**
   - Upload all PHP files from `public/api/` to your server's `api/` directory
   - Make sure to also upload the `.htaccess` file

3. **Set Permissions**
   - Set permissions:
     - PHP files: `644` (rw-r--r--)
     - Directories: `755` (rwxr-xr-x)
   - Create a `logs` directory and make it writable: `chmod 777 logs`

## 5. Test the Installation

1. **Test Database Connection**
   - Visit `https://mohallapaatshala.org/api/test-connection.php`
   - You should see a JSON response with `"status": "success"`

2. **Test the Donation Form**
   - Visit your donation page
   - Fill out the form and test a small donation
   - Verify the donation is recorded in your database

## Troubleshooting

1. **Check PHP Error Logs**
   - If you encounter issues, check the logs at `api/logs/` directory
   - Common hosting paths: `/home/username/logs/` or accessible via cPanel

2. **PHP Requirements**
   - Make sure your PHP version is 7.3 or higher
   - Required extensions: curl, json, pdo, pdo_mysql

3. **Database Connection Issues**
   - Double-check database credentials in `config.php`
   - Verify your database exists and the donations table was created properly

4. **Payment Processing Issues**
   - Verify your Razorpay keys are correct
   - Test with a small amount (e.g., ₹1) to verify integration 