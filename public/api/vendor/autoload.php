<?php
/**
 * Simple autoloader for manual Razorpay SDK installation
 * For shared hosting where Composer cannot be run directly
 * 
 * Note: You'll need to manually download the Razorpay PHP SDK from:
 * https://github.com/razorpay/razorpay-php/releases
 * 
 * Extract it and upload the files to the 'vendor/razorpay-php' folder
 */

// Check if the Razorpay SDK exists
if (file_exists(__DIR__ . '/razorpay-php/Razorpay.php')) {
    // Load the Razorpay SDK
    require_once __DIR__ . '/razorpay-php/Razorpay.php';
} else {
    // SDK not found, log error
    error_log('Razorpay SDK not found. Please download and install it manually.');
    
    // Define a mock Api class to prevent fatal errors
    // This is just a fallback to prevent crashes, but payments won't work
    if (!class_exists('\\Razorpay\\Api\\Api')) {
        // Define mock classes
        class RazorpayMockApi {
            public function __construct($key, $secret) {
                error_log("Mock Razorpay API created. Real SDK not installed.");
            }
            
            public function __get($name) {
                return new RazorpayMockEndpoint();
            }
        }
        
        class RazorpayMockEndpoint {
            public function create($data) {
                error_log("Mock Razorpay endpoint called. Real SDK not installed.");
                return ['id' => 'mock_' . time()];
            }
            
            public function verifyWebhookSignature($payload, $signature, $secret) {
                error_log("Mock webhook verification. Real SDK not installed.");
                return true;
            }
        }
        
        // Create namespace with class alias
        class_alias('RazorpayMockApi', 'Razorpay\\Api\\Api');
        class_alias('RazorpayMockEndpoint', 'Razorpay\\Api\\Utility');
    }
}
?> 