<?php
// Database Configuration
define('DB_HOST', 'localhost');
define('DB_USERNAME', 'u280927838_askery');
define('DB_PASSWORD', 'AskerY786.@');
define('DB_NAME', 'u280927838_mohalla');

// Razorpay Configuration
define('RAZORPAY_KEY_ID', 'rzp_live_DbvUAjEWa4CsZc');     // Live key from existing code
define('RAZORPAY_KEY_SECRET', 'YOUR_KEY_SECRET');          // Replace with your actual Razorpay key secret
define('RAZORPAY_WEBHOOK_SECRET', 'YOUR_WEBHOOK_SECRET');  // Replace with your actual Razorpay webhook secret

// Establish database connection
try {
    $conn = new PDO("mysql:host=" . DB_HOST . ";dbname=" . DB_NAME, DB_USERNAME, DB_PASSWORD);
    // Set the PDO error mode to exception
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    die("CONNECTION FAILED: " . $e->getMessage());
}

// Response headers
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: https://mohallapaatshala.org');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit;
}
?> 