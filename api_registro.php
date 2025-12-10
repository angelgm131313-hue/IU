<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

$conn = new mysqli('localhost', 'root', '', 'tuluz');

if ($conn->connect_error) {
    die(json_encode(['status' => 'error', 'message' => 'Conexión fallida']));
}

$data = json_decode(file_get_contents('php://input'), true);

$nombre = $conn->real_escape_string($data['nombre']);
$email = $conn->real_escape_string($data['email']);
$telefono = $conn->real_escape_string($data['telefono'] ?? '');
$plan = $conn->real_escape_string($data['plan'] ?? 'basico');
$password = hash('sha256', $data['password']);

$sql = "INSERT INTO usuarios (nombre, email, telefono, plan, password) VALUES ('$nombre', '$email', '$telefono', '$plan', '$password')";

if ($conn->query($sql) === TRUE) {
    $token = base64_encode($email . ':' . time());
    echo json_encode([
        'status' => 'success',
        'message' => 'Registro exitoso',
        'token' => $token,
        'user' => ['nombre' => $nombre, 'email' => $email, 'plan' => $plan]
    ]);
} else {
    if ($conn->errno === 1062) { // Duplicate entry
        http_response_code(400);
        echo json_encode(['status' => 'error', 'message' => 'Este email ya está registrado']);
    } else {
        http_response_code(500);
        echo json_encode(['status' => 'error', 'message' => 'Error en el servidor']);
    }
}
$conn->close();
?>