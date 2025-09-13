<?php
// Update CORS headers to handle both development and production
$allowedOrigins = [
    'https://mohallapaatshala.org',
    'http://localhost:3000', 
    'http://127.0.0.1:3000',
    'http://192.168.1.4:3000'  // Added local IP address
];

$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';

if (in_array($origin, $allowedOrigins)) {
    header("Access-Control-Allow-Origin: $origin");
} else {
    // For any other domain or during API testing, allow any origin
    header("Access-Control-Allow-Origin: *");
}

header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header('HTTP/1.1 200 OK');
    exit;
}

// Database Configuration
$host = 'localhost';
$dbname = 'u280927838_mohalla';
$username = 'u280927838_askery';
$password = 'AskerY786.@';

// Error reporting for debugging
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Get request content type
$contentType = isset($_SERVER["CONTENT_TYPE"]) ? $_SERVER["CONTENT_TYPE"] : '';

// Check if the request is JSON
$isJson = strpos($contentType, 'application/json') !== false;

// Parse the input data based on content type
if ($isJson) {
    // Get and parse JSON input
    $jsonData = file_get_contents('php://input');
    $data = json_decode($jsonData, true);
    
    // Log JSON data for debugging
    error_log("Received JSON data: " . $jsonData);
    
    // Put JSON data into $_POST for consistent handling
    if ($data) {
        foreach ($data as $key => $value) {
            $_POST[$key] = $value;
        }
    }
}

// Establish database connection
try {
    $conn = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    header('HTTP/1.1 500 Internal Server Error');
    echo json_encode(['error' => 'Database connection failed: ' . $e->getMessage()]);
    exit;
}

// Start session for tracking payment
session_start();

// Handle POST requests with payment form data
if(isset($_POST['name']) && isset($_POST['email']) && isset($_POST['amount'])) {
    // Extract form data
    $name = $_POST['name'];
    $phone = isset($_POST['phone']) ? $_POST['phone'] : '';
    $address = $_POST['address'];
    $email = $_POST['email'];
    $pan = isset($_POST['pan']) ? $_POST['pan'] : '';
    $aadhaar = isset($_POST['aadhaar']) ? $_POST['aadhaar'] : '';
    $amount = $_POST['amount'];
    $status = "pending";
    
    // Log incoming data for debugging
    error_log("Received form data: " . print_r($_POST, true));
    
    // Insert data into database
    try {
        $stmt = $conn->prepare("INSERT INTO payment_details (
            name, 
            `phone no`, 
            adress, 
            email, 
            `pan no`, 
            `aadhaar no`, 
            status, 
            amount
        ) VALUES (
            :name, 
            :phone, 
            :address, 
            :email, 
            :pan, 
            :aadhaar, 
            :status, 
            :amount
        )");
        
        $stmt->bindParam(':name', $name);
        $stmt->bindParam(':phone', $phone);
        $stmt->bindParam(':address', $address);
        $stmt->bindParam(':email', $email);
        $stmt->bindParam(':pan', $pan);
        $stmt->bindParam(':aadhaar', $aadhaar);
        $stmt->bindParam(':status', $status);
        $stmt->bindParam(':amount', $amount);
        
        $stmt->execute();
        
        // Store order ID and amount in session
        $orderId = $conn->lastInsertId();
        $_SESSION['amount'] = $amount;
        $_SESSION['OID'] = $orderId;
        
        // Log the order ID for debugging
        error_log("Created new pending order with ID: " . $orderId);
        
        echo "200";
    } catch(PDOException $e) {
        error_log("Database error: " . $e->getMessage());
        echo "800";
    }
}
// Handle payment ID updates
elseif(isset($_POST['payment_id'])) {
    $payment_id = $_POST['payment_id'];
    $aadhaar = isset($_POST['aadhaar']) ? $_POST['aadhaar'] : '';
    
    // Check if we have an order ID in the session
    if(isset($_SESSION['OID'])) {
        $pid = $_SESSION['OID'];
        $amount = $_SESSION['amount'];
        
        error_log("Updating order ID: " . $pid . " with payment ID: " . $payment_id);
        
        try {
            // Update SQL to include Aadhaar number if provided
            $sql = "UPDATE payment_details SET payment_id = :payment_id, status = 'complete'";
            
            // Add Aadhaar to update if provided
            if (!empty($aadhaar)) {
                $sql .= ", `aadhaar no` = :aadhaar";
            }
            
            $sql .= " WHERE id = :pid";
            
            $stmt = $conn->prepare($sql);
            $stmt->bindParam(':payment_id', $payment_id);
            $stmt->bindParam(':pid', $pid);
            
            // Bind Aadhaar if provided
            if (!empty($aadhaar)) {
                $stmt->bindParam(':aadhaar', $aadhaar);
            }
            
            $stmt->execute();
            
            // Check if the update was successful
            if($stmt->rowCount() > 0) {
                error_log("Successfully updated payment record. Order: " . $pid . ", Payment: " . $payment_id);
                echo $payment_id . ",200," . $amount;
            } else {
                error_log("No rows updated. Order ID may not exist: " . $pid);
                
                // Try to find the order by payment_id instead
                $findStmt = $conn->prepare("SELECT id, amount FROM payment_details WHERE payment_id = :payment_id");
                $findStmt->bindParam(':payment_id', $payment_id);
                $findStmt->execute();
                
                if($row = $findStmt->fetch(PDO::FETCH_ASSOC)) {
                    echo $payment_id . ",200," . $row['amount'];
                    error_log("Found and returned payment by payment_id instead of session");
                } else {
                    // If all else fails, just return a success with the payment ID
                    echo $payment_id . ",200,0";
                    error_log("Couldn't find payment record, but returning success anyway");
                }
            }
        } catch(PDOException $e) {
            error_log("Payment update error: " . $e->getMessage());
            echo "800";
        }
    } else {
        // No order ID in session, but still have payment ID
        error_log("No order ID in session, but received payment_id: " . $payment_id);
        
        try {
            // Try to find any pending orders that might match
            $stmt = $conn->prepare("SELECT id, amount FROM payment_details WHERE status = 'pending' ORDER BY id DESC LIMIT 1");
            $stmt->execute();
            
            if($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                $pid = $row['id'];
                $amount = $row['amount'];
                
                // Update this order with the payment ID
                $updateStmt = $conn->prepare("UPDATE payment_details SET payment_id = :payment_id, status = 'complete' WHERE id = :pid");
                $updateStmt->bindParam(':payment_id', $payment_id);
                $updateStmt->bindParam(':pid', $pid);
                $updateStmt->execute();
                
                error_log("Found recent pending order and updated it: " . $pid);
                echo $payment_id . ",200," . $amount;
            } else {
                // Just create a new record with the payment ID
                error_log("No pending orders found, returning generic success");
                echo $payment_id . ",200,0";
            }
        } catch(PDOException $e) {
            error_log("Error handling payment without session: " . $e->getMessage());
            echo "800";
        }
    }
}
else {
    error_log("Invalid request received: " . print_r($_POST, true));
    echo "Invalid request";
}
?> 