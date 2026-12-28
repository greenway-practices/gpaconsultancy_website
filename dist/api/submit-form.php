<?php
// GPA Consultancy form endpoint for cPanel/PHP hosting.
// This file is copied to /api/submit-form.php by the Vite public/ build.

declare(strict_types=1);

const RECIPIENT = 'info@gpaconsultancy.com';
const FROM_ADDRESS = 'no-reply@gpaconsultancy.com';

$allowedOrigins = [
    'https://gpaconsultancy.com',
    'https://www.gpaconsultancy.com',
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:5175',
    'http://127.0.0.1:5173',
    'http://127.0.0.1:5174',
    'http://127.0.0.1:5175',
];

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$isLocalDevOrigin = $origin !== '' && preg_match('~^http://(localhost|127\.0\.0\.1)(:\d+)?$~i', $origin) === 1;
if ($origin !== '' && (in_array($origin, $allowedOrigins, true) || $isLocalDevOrigin)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
}
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Method not allowed.']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'message' => 'Invalid form request.']);
    exit;
}

// Honeypot for simple bot protection.
if (!empty($data['website'])) {
    echo json_encode(['ok' => true]);
    exit;
}

$formType = trim((string)($data['formType'] ?? 'Website Contact Form'));
$formType = preg_replace('/[\r\n]+/', ' ', $formType) ?: 'Website Contact Form';
$formType = substr($formType, 0, 120);
unset($data['formType'], $data['website']);

$normalized = [];
foreach ($data as $key => $value) {
    if (is_array($value)) {
        $value = implode(', ', array_map('strval', $value));
    }
    $key = trim((string)$key);
    $value = trim((string)$value);
    if ($key === '' || $value === '') {
        continue;
    }
    $normalized[$key] = $value;
}

$email = '';
foreach ($normalized as $key => $value) {
    if (stripos($key, 'email') !== false) {
        $email = trim($value);
        break;
    }
}

if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'Please enter a valid email address.']);
    exit;
}

if (count($normalized) === 0) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'Please provide your form details.']);
    exit;
}

$lines = [];
foreach ($normalized as $key => $value) {
    $safeKey = preg_replace('/[\r\n]+/', ' ', $key) ?: 'Field';
    $safeValue = preg_replace('/\r\n?/', "\n", $value) ?? $value;
    $lines[] = $safeKey . ': ' . $safeValue;
}

$subject = 'GPA Consultancy — ' . $formType;
$subject = preg_replace('/[\r\n]+/', ' ', $subject) ?: 'GPA Consultancy Website Form';
$subject = substr($subject, 0, 180);

$body = "GPA Consultancy Website Form Submission\n";
$body .= "========================================\n\n";
$body .= implode("\n", $lines);
$body .= "\n\nSubmitted from: " . ($_SERVER['HTTP_REFERER'] ?? 'Website') . "\n";
$body .= "Submitted at: " . date('Y-m-d H:i:s T') . "\n";

$headers = [];
$headers[] = 'From: GPA Consultancy <' . FROM_ADDRESS . '>';
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-Type: text/plain; charset=UTF-8';
if ($email !== '') {
    $headers[] = 'Reply-To: ' . $email;
}

$sent = @mail(RECIPIENT, $subject, $body, implode("\r\n", $headers));

if (!$sent) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'message' => 'The email server could not accept the submission. Please try again or contact us directly.'
    ]);
    exit;
}

echo json_encode(['ok' => true, 'message' => 'Your request has been sent successfully.']);
