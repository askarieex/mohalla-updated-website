<?php
require_once 'config.php';
require_once 'utils.php';

// Make sure it's a POST request
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(generateResponse(false, 'Invalid request method'));
    exit;
}

// Get POST data
$postData = json_decode(file_get_contents('php://input'), true);
if (!$postData) {
    $postData = $_POST;
}

// Sanitize input
$postData = sanitizeInput($postData);

// Log request data
logData($postData, 'order_request');

// Validate form data
$validation = validateDonationData($postData);
if (!$validation['valid']) {
    echo json_encode(generateResponse(false, 'Validation failed', ['errors' => $validation['errors']]));
    exit;
}

try {
    // Extract form data
    $name = $postData['name'];
    $email = $postData['email'];
    $amount = $postData['amount'];
    $address = $postData['address'];
    $phone = isset($postData['phone']) ? $postData['phone'] : '';
    $taxDeduction = isset($postData['tax_deduction']) ? $postData['tax_deduction'] : 'no';
    $panNumber = isset($postData['pan_number']) ? $postData['pan_number'] : '';
    $aadhaarNumber = isset($postData['aadhaar_number']) ? $postData['aadhaar_number'] : '';

    // Save donation details to database
    $stmt = $conn->prepare("INSERT INTO donations 
        (name, email, amount, address, phone, tax_deduction, pan_number, aadhaar_number, status, created_at) 
        VALUES 
        (:name, :email, :amount, :address, :phone, :tax_deduction, :pan_number, :aadhaar_number, 'initiated', NOW())");

    $stmt->bindParam(':name', $name);
    $stmt->bindParam(':email', $email);
    $stmt->bindParam(':amount', $amount);
    $stmt->bindParam(':address', $address);
    $stmt->bindParam(':phone', $phone);
    $stmt->bindParam(':tax_deduction', $taxDeduction);
    $stmt->bindParam(':pan_number', $panNumber);
    $stmt->bindParam(':aadhaar_number', $aadhaarNumber);
    $stmt->execute();

    $donationId = $conn->lastInsertId();
    $receiptId = generateReceiptId();

    // Generate amount in paisa (as required by Razorpay)
    $amountInPaisa = $amount * 100;

    // Include Razorpay PHP SDK
    // Note: You should download the Razorpay PHP SDK to the vendor directory
    // https://github.com/razorpay/razorpay-php
    require_once __DIR__ . '/vendor/autoload.php';

    // Create a Razorpay Order
    $api = new Razorpay\Api\Api(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET);
    
    // Creating order
    $orderData = [
        'receipt'         => $receiptId,
        'amount'          => $amountInPaisa,
        'currency'        => 'INR',
        'notes'           => [
            'donation_id'     => $donationId,
            'name'            => $name,
            'email'           => $email,
            'phone'           => $phone,
            'tax_deduction'   => $taxDeduction
        ]
    ];
    
    $razorpayOrder = $api->order->create($orderData);
    $razorpayOrderId = $razorpayOrder['id'];
    
    // Update donation with Razorpay order ID
    $updateStmt = $conn->prepare("UPDATE donations SET razorpay_order_id = :order_id, receipt_id = :receipt_id WHERE id = :donation_id");
    $updateStmt->bindParam(':order_id', $razorpayOrderId);
    $updateStmt->bindParam(':receipt_id', $receiptId);
    $updateStmt->bindParam(':donation_id', $donationId);
    $updateStmt->execute();
    
    // Return success response with order details
    echo json_encode(generateResponse(true, 'Order created successfully', [
        'order_id' => $razorpayOrderId,
        'amount' => $amount,
        'key_id' => RAZORPAY_KEY_ID,
        'donation_id' => $donationId,
        'receipt_id' => $receiptId,
        'name' => $name,
        'email' => $email,
        'phone' => $phone
    ]));

} catch (Exception $e) {
    logData($e->getMessage(), 'error');
    echo json_encode(generateResponse(false, 'An error occurred: ' . $e->getMessage()));
}
?> 