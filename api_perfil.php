<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

$conn = new mysqli('localhost', 'root', '', 'tuluz');
if ($conn->connect_error) die(json_encode(['error' => 'DB error']));

$token = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
if (!$token) {
    echo json_encode(['error' => 'No autorizado']);
    exit();
}

// Aquí puedes decodificar el token y devolver datos reales
echo json_encode(['message' => 'API perfil funcionando']);
?>