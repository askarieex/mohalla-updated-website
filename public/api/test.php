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
header('Content-Type: application/json');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header('HTTP/1.1 200 OK');
    exit;
}

// Get request method and client IP for debugging
$method = $_SERVER['REQUEST_METHOD'];
$clientIp = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : 'unknown';
$requestHeaders = getallheaders();

// Basic test response
echo json_encode([
    'status' => 'success', 
    'message' => 'API connection successful',
    'timestamp' => date('Y-m-d H:i:s'),
    'origin' => $origin,
    'client_ip' => $clientIp,
    'request_method' => $method,
    'cors_enabled' => true,
    'request_headers' => $requestHeaders
]);
?> 