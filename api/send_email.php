<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);

    $name = $data['name'] ?? '';
    $email = $data['email'] ?? '';
    $phone = $data['phone'] ?? '';
    $message = $data['message'] ?? '';

    if (empty($name) || empty($email) || empty($message)) {
        http_response_code(400);
        echo json_encode(["success" => false, "message" => "Dados incompletos"]);
        exit;
    }

    $to = "seuemail@exemplo.com"; // Replace with actual email
    $subject = "Novo contato de: $name";
    $body = "Nome: $name\nEmail: $email\nTelefone: $phone\n\nMensagem:\n$message";
    $headers = "From: $email";

    // In a real environment, you would use mail() or a library like PHPMailer
    // For this demo, we'll simulate success
    // $sent = mail($to, $subject, $body, $headers);
    $sent = true; 

    if ($sent) {
        echo json_encode(["success" => true, "message" => "Email enviado com sucesso"]);
    } else {
        http_response_code(500);
        echo json_encode(["success" => false, "message" => "Erro ao enviar email"]);
    }
} else {
    http_response_code(405);
    echo json_encode(["success" => false, "message" => "Método não permitido"]);
}
?>
