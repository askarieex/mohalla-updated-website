<?php
require_once 'config.php';

/**
 * Generate a response array
 * 
 * @param bool $success Whether the request was successful
 * @param string $message A message explaining the result
 * @param array $data Additional data to include in the response
 * @return array The response array
 */
function generateResponse($success, $message, $data = []) {
    $response = [
        'success' => $success,
        'message' => $message
    ];

    if (!empty($data)) {
        $response['data'] = $data;
    }

    return $response;
}

/**
 * Validate donation form data
 * 
 * @param array $data Form data to validate
 * @return array Array with 'valid' boolean and 'errors' array
 */
function validateDonationData($data) {
    $errors = [];
    
    // Required fields
    $requiredFields = ['name', 'email', 'amount', 'address'];
    foreach ($requiredFields as $field) {
        if (!isset($data[$field]) || empty(trim($data[$field]))) {
            $errors[$field] = ucfirst($field) . " is required";
        }
    }
    
    // Validate email format
    if (isset($data['email']) && !empty($data['email']) && !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
        $errors['email'] = "Invalid email format";
    }
    
    // Validate amount is numeric and positive
    if (isset($data['amount']) && !empty($data['amount'])) {
        if (!is_numeric($data['amount']) || $data['amount'] <= 0) {
            $errors['amount'] = "Amount must be a positive number";
        }
    }
    
    // Validate PAN number format if required
    if ((isset($data['tax_deduction']) && $data['tax_deduction'] === 'yes') || 
        (isset($data['amount']) && $data['amount'] > 2000)) {
        if (!isset($data['pan_number']) || empty($data['pan_number'])) {
            $errors['pan_number'] = "PAN number is required";
        } else if (!preg_match('/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/', $data['pan_number'])) {
            $errors['pan_number'] = "Invalid PAN number format";
        }
    }
    
    // Validate Aadhaar number if amount > 2000
    if (isset($data['amount']) && $data['amount'] > 2000) {
        if (!isset($data['aadhaar_number']) || empty($data['aadhaar_number'])) {
            $errors['aadhaar_number'] = "Aadhaar number is required for amounts over ₹2,000";
        } else if (!preg_match('/^\d{12}$/', $data['aadhaar_number'])) {
            $errors['aadhaar_number'] = "Aadhaar number must be 12 digits";
        }
    }
    
    return [
        'valid' => empty($errors),
        'errors' => $errors
    ];
}

/**
 * Log data to a file
 * 
 * @param mixed $data Data to log
 * @param string $type Type of log (error, info, debug)
 */
function logData($data, $type = 'info') {
    $logFile = __DIR__ . '/logs/' . date('Y-m-d') . '_' . $type . '.log';
    
    // Create logs directory if it doesn't exist
    if (!is_dir(__DIR__ . '/logs')) {
        mkdir(__DIR__ . '/logs', 0777, true);
    }
    
    $logData = date('Y-m-d H:i:s') . ' - ' . print_r($data, true) . "\n\n";
    file_put_contents($logFile, $logData, FILE_APPEND);
}

/**
 * Sanitize input data
 * 
 * @param mixed $data Data to sanitize
 * @return mixed Sanitized data
 */
function sanitizeInput($data) {
    if (is_array($data)) {
        foreach ($data as $key => $value) {
            $data[$key] = sanitizeInput($value);
        }
    } else {
        $data = trim($data);
        $data = stripslashes($data);
        $data = htmlspecialchars($data);
    }
    
    return $data;
}

/**
 * Generate a unique receipt ID
 * 
 * @return string Unique receipt ID
 */
function generateReceiptId() {
    return 'MP' . strtoupper(uniqid()) . time();
}
?> 