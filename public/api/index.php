<?php
// API Documentation and Index
require_once 'config.php';

// Check if API documentation is explicitly requested
if (isset($_GET['docs']) && $_GET['docs'] === 'true') {
    // Set content type to HTML
    header('Content-Type: text/html');
    
    // Disable showing the documentation in production for security
    if (strpos($_SERVER['HTTP_HOST'], 'localhost') === false && strpos($_SERVER['HTTP_HOST'], '127.0.0.1') === false) {
        die('API documentation only available in development environment.');
    }
    
    // Show API docs
    echo <<<HTML
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Mohalla Paatshala API Documentation</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; max-width: 800px; margin: 0 auto; padding: 20px; }
            h1 { color: #0c3a56; }
            h2 { color: #0c3a56; margin-top: 30px; }
            pre { background: #f4f4f4; padding: 10px; border-radius: 5px; overflow-x: auto; }
            .endpoint { background: #f9f9f9; padding: 15px; border-left: 4px solid #16a34a; margin-bottom: 20px; }
            .method { display: inline-block; padding: 3px 6px; border-radius: 3px; font-size: 12px; margin-right: 10px; }
            .post { background: #4CAF50; color: white; }
            .get { background: #2196F3; color: white; }
        </style>
    </head>
    <body>
        <h1>Mohalla Paatshala API Documentation</h1>
        
        <p>This API provides endpoints for processing donations and payments via Razorpay integration.</p>
        
        <h2>Endpoints</h2>
        
        <div class="endpoint">
            <h3><span class="method post">POST</span> /api/create-order.php</h3>
            <p>Creates a new donation order in Razorpay.</p>
            
            <h4>Request Parameters:</h4>
            <pre>
{
  "name": "Donor Name",
  "email": "donor@example.com",
  "amount": "1000",
  "address": "Donor Address",
  "phone": "9999999999",
  "tax_deduction": "yes",
  "pan_number": "ABCTY1234D",
  "aadhaar_number": "123456789012"
}
            </pre>
            
            <h4>Response:</h4>
            <pre>
{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "order_id": "order_123456789",
    "amount": "1000",
    "key_id": "rzp_test_xxx",
    "donation_id": "123",
    "receipt_id": "MP123456789",
    "name": "Donor Name",
    "email": "donor@example.com",
    "phone": "9999999999"
  }
}
            </pre>
        </div>
        
        <div class="endpoint">
            <h3><span class="method post">POST</span> /api/verify-payment.php</h3>
            <p>Webhook endpoint for Razorpay to notify about payment status changes.</p>
            <p>This endpoint validates the webhook signature and processes payment events.</p>
        </div>
        
        <div class="endpoint">
            <h3><span class="method get">GET</span> /api/test-connection.php</h3>
            <p>Tests database connectivity. Useful for checking if the API is properly configured.</p>
            
            <h4>Response:</h4>
            <pre>
{
  "status": "success",
  "message": "Database connection working properly",
  "php_version": "8.1.0",
  "server_info": "MySQL Server Information"
}
            </pre>
        </div>
        
        <h2>Error Handling</h2>
        <p>All endpoints return errors in the following format:</p>
        <pre>
{
  "success": false,
  "message": "Error message description",
  "data": {
    "errors": {
      "field_name": "Field specific error"
    }
  }
}
        </pre>
        
        <h2>Authentication</h2>
        <p>The payment verification webhook requires signature verification using the Razorpay webhook secret.</p>
        
        <footer style="margin-top: 40px; border-top: 1px solid #eee; padding-top: 10px; color: #666;">
            <p>Mohalla Paatshala Foundation API &copy; 2025</p>
        </footer>
    </body>
    </html>
HTML;
    exit;
}

// Redirect to the test connection endpoint by default
header('Location: test-connection.php');
exit;
?> 