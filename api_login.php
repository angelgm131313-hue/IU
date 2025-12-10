<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

$conn = new mysqli('localhost', 'root', '', 'tuluz');

if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Error de conexión']);
    exit();
}

$data = json_decode(file_get_contents('php://input'), true);

if (!$data || !isset($data['email']) || !isset($data['password'])) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Datos incompletos']);
    exit();
}

$email = $conn->real_escape_string($data['email']);
$password = hash('sha256', $data['password']);

$stmt = $conn->prepare("SELECT id, nombre, email, plan FROM usuarios WHERE email = ? AND password = ?");
$stmt->bind_param("ss", $email, $password);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 1) {
    $user = $result->fetch_assoc();
    $token = base64_encode($email . ':' . time());
    echo json_encode([
        'status' => 'success',
        'token' => $token,
        'user' => [
            'nombre' => $user['nombre'],
            'email' => $user['email'],
            'plan' => $user['plan']
        ]
    ]);
} else {
    http_response_code(401);
    echo json_encode(['status' => 'error', 'message' => 'Credenciales incorrectas']);
}

$stmt->close();
$conn->close();
?>