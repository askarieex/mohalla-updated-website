<?php
require_once 'config.php';

// Simple endpoint to test database connection
try {
    $stmt = $conn->query("SELECT 1");
    echo json_encode([
        'status' => 'success',
        'message' => 'Database connection working properly',
        'php_version' => PHP_VERSION,
        'server_info' => $conn->getAttribute(PDO::ATTR_SERVER_INFO)
    ]);
} catch (PDOException $e) {
    echo json_encode([
        'status' => 'error',
        'message' => 'Database connection failed',
        'error' => $e->getMessage(),
        'php_version' => PHP_VERSION
    ]);
}
?> 