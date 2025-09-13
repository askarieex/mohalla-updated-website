# Simple Donation System Setup

This guide helps you set up the donation system with minimal PHP backend requirements.

## 1. Database Setup

1. **Create the payment_details Table**
   - Log in to your hosting control panel (cPanel, Plesk, etc.)
   - Access phpMyAdmin
   - Select your database `u280927838_mohalla`
   - Run the SQL from `create_payment_table.sql`:

```sql
CREATE TABLE IF NOT EXISTS `payment_details` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `phone no` varchar(20) DEFAULT NULL,
  `adress` text NOT NULL,
  `email` varchar(255) NOT NULL,
  `pan no` varchar(10) DEFAULT NULL,
  `status` enum('pending','complete','failed') DEFAULT 'pending',
  `payment_id` varchar(100) DEFAULT NULL,
  `amount` decimal(10,2) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_payment_id` (`payment_id`),
  KEY `idx_status` (`status`),
  KEY `idx_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

## 2. Upload Files

1. Upload the following files to your server's `/api` directory:
   - `payment_process.php` - Handles form submission and payments

2. Test the connection by accessing:
   - `https://mohallapaatshala.org/api/payment_process.php`
   - You should see "Invalid request" as a response

## 3. Update Frontend URL

Ensure the frontend donateForm.tsx is using the correct URL for your API:

```typescript
jQuery.ajax({
  type: 'post',
  url: '/api/payment_process.php', // This should match your path
  data: formValues,
  // ...
});
```

## 4. Testing

1. Visit your donation page on the website
2. Fill out the form
3. Click "Proceed to Checkout"
4. Complete a test payment with Razorpay
5. Verify the payment is recorded in your database

## Troubleshooting

1. If you encounter issues:
   - Check your PHP error log
   - Verify your database credentials are correct
   - Make sure the payment_details table exists

2. Session Issues:
   - If payment status is not updating, check if sessions are working
   - You may need to configure PHP sessions in your hosting environment 