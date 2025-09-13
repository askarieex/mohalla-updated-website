<?php
require_once 'config.php';
require_once 'utils.php';

// Get payment details
$postData = json_decode(file_get_contents('php://input'), true);

// Log webhook request
logData($postData, 'payment_webhook');

// Verify the webhook signature
try {
    // Include Razorpay PHP SDK
    require_once __DIR__ . '/vendor/autoload.php';
    
    $api = new Razorpay\Api\Api(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET);
    
    // Get webhook signature from header
    $webhookSignature = isset($_SERVER['HTTP_X_RAZORPAY_SIGNATURE']) ? $_SERVER['HTTP_X_RAZORPAY_SIGNATURE'] : '';
    
    if (empty($webhookSignature)) {
        logData('Missing Razorpay signature', 'error');
        http_response_code(400);
        exit;
    }

    // Verify the webhook
    $api->utility->verifyWebhookSignature(file_get_contents('php://input'), $webhookSignature, RAZORPAY_WEBHOOK_SECRET);
    
    // Process the payment event
    if ($postData['event'] === 'payment.captured') {
        $paymentData = $postData['payload']['payment']['entity'];
        $orderId = $paymentData['order_id'];
        $paymentId = $paymentData['id'];
        $amount = $paymentData['amount'] / 100; // Convert from paisa to rupees
        $status = 'completed';
        
        // Update donation status in database
        $stmt = $conn->prepare("UPDATE donations SET 
            status = :status, 
            razorpay_payment_id = :payment_id, 
            payment_date = NOW(),
            amount_paid = :amount
            WHERE razorpay_order_id = :order_id");
            
        $stmt->bindParam(':status', $status);
        $stmt->bindParam(':payment_id', $paymentId);
        $stmt->bindParam(':amount', $amount);
        $stmt->bindParam(':order_id', $orderId);
        $stmt->execute();
        
        // Get donation details for receipt
        $donationStmt = $conn->prepare("SELECT * FROM donations WHERE razorpay_order_id = :order_id");
        $donationStmt->bindParam(':order_id', $orderId);
        $donationStmt->execute();
        $donation = $donationStmt->fetch(PDO::FETCH_ASSOC);
        
        // Send thank you email with receipt
        if ($donation) {
            sendThankYouEmail($donation);
        }
        
        // Success response
        http_response_code(200);
        echo json_encode(['status' => 'success']);
    } 
    else if ($postData['event'] === 'payment.failed') {
        $paymentData = $postData['payload']['payment']['entity'];
        $orderId = $paymentData['order_id'];
        $paymentId = $paymentData['id'];
        $errorCode = isset($paymentData['error_code']) ? $paymentData['error_code'] : '';
        $errorDescription = isset($paymentData['error_description']) ? $paymentData['error_description'] : 'Payment failed';
        
        // Update donation status in database
        $status = 'failed';
        $stmt = $conn->prepare("UPDATE donations SET 
            status = :status, 
            razorpay_payment_id = :payment_id, 
            payment_date = NOW(),
            notes = :notes
            WHERE razorpay_order_id = :order_id");
            
        $stmt->bindParam(':status', $status);
        $stmt->bindParam(':payment_id', $paymentId);
        $notes = "Error: $errorCode - $errorDescription";
        $stmt->bindParam(':notes', $notes);
        $stmt->bindParam(':order_id', $orderId);
        $stmt->execute();
        
        // Success response
        http_response_code(200);
        echo json_encode(['status' => 'payment_failed']);
    }
    else {
        // Unknown event
        logData('Unknown payment event: ' . $postData['event'], 'info');
        http_response_code(200);
        echo json_encode(['status' => 'unknown_event']);
    }
} 
catch (Exception $e) {
    logData('Payment verification error: ' . $e->getMessage(), 'error');
    http_response_code(400);
    echo json_encode(['error' => $e->getMessage()]);
}

/**
 * Send thank you email with receipt
 * 
 * @param array $donation Donation details
 */
function sendThankYouEmail($donation) {
    try {
        $to = $donation['email'];
        $subject = "Thank You for Your Donation - Receipt #{$donation['receipt_id']}";
        
        // Set email headers
        $headers = "MIME-Version: 1.0" . "\r\n";
        $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
        $headers .= "From: Mohalla Paatshala <donations@mohallapaatshala.org>" . "\r\n";
        
        // Email template
        $message = '
        <html>
        <head>
            <title>Donation Receipt</title>
            <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { text-align: center; margin-bottom: 20px; }
                .logo { max-width: 150px; }
                h1 { color: #0c3a56; }
                .receipt { border: 1px solid #ddd; padding: 20px; margin-top: 20px; }
                .receipt-row { margin-bottom: 10px; display: flex; }
                .receipt-label { font-weight: bold; width: 150px; }
                .footer { margin-top: 30px; font-size: 12px; color: #666; text-align: center; }
                .thank-you { font-size: 18px; color: #16a34a; margin-top: 20px; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <img src="https://mohallapaatshala.org/images/logo.png" alt="Mohalla Paatshala Logo" class="logo">
                    <h1>Thank You for Your Donation!</h1>
                </div>
                
                <p>Dear ' . htmlspecialchars($donation['name']) . ',</p>
                
                <p>Thank you for your generous donation to Mohalla Paatshala Foundation. Your support helps us continue our mission of empowering children through quality education.</p>
                
                <div class="receipt">
                    <h2>Donation Receipt</h2>
                    
                    <div class="receipt-row">
                        <span class="receipt-label">Receipt ID:</span>
                        <span>' . htmlspecialchars($donation['receipt_id']) . '</span>
                    </div>
                    
                    <div class="receipt-row">
                        <span class="receipt-label">Date:</span>
                        <span>' . htmlspecialchars($donation['payment_date']) . '</span>
                    </div>
                    
                    <div class="receipt-row">
                        <span class="receipt-label">Amount:</span>
                        <span>₹' . htmlspecialchars(number_format($donation['amount_paid'], 2)) . '</span>
                    </div>
                    
                    <div class="receipt-row">
                        <span class="receipt-label">Payment ID:</span>
                        <span>' . htmlspecialchars($donation['razorpay_payment_id']) . '</span>
                    </div>
                    
                    <div class="receipt-row">
                        <span class="receipt-label">Tax Deduction:</span>
                        <span>' . ($donation['tax_deduction'] === 'yes' ? 'Yes - 80G Applicable' : 'No') . '</span>
                    </div>';
                    
        if ($donation['tax_deduction'] === 'yes') {
            $message .= '
                    <div class="receipt-row">
                        <span class="receipt-label">PAN:</span>
                        <span>' . htmlspecialchars($donation['pan_number']) . '</span>
                    </div>';
        }
        
        $message .= '                
                </div>
                
                <p class="thank-you">Your contribution makes a difference in children\'s lives!</p>
                
                <p>If you have any questions about your donation, please contact us at <a href="mailto:info@mohallapaatshala.org">info@mohallapaatshala.org</a>.</p>
                
                <div class="footer">
                    <p>Mohalla Paatshala Foundation<br>
                    House no. 3/900, Head Post office Road, Guna 473001, INDIA<br>
                    CIN- U80902DL2021NPL381343</p>
                </div>
            </div>
        </body>
        </html>';
        
        // Send email
        mail($to, $subject, $message, $headers);
        
        logData("Thank you email sent to {$donation['email']}", 'info');
    } catch (Exception $e) {
        logData("Email sending failed: " . $e->getMessage(), 'error');
    }
}
?> 