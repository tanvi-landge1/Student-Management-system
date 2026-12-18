<?php
// Local XAMPP defaults. Change these values to match your hosting provider
// when deploying online. Do not commit production passwords to a public repo.
$db_host = "localhost";
$db_user = "root";
$db_password = "";
$db_name = "student_db";

$conn = new mysqli($db_host, $db_user, $db_password, $db_name);

if ($conn->connect_error) {
    http_response_code(500);
    header("Content-Type: application/json");
    echo json_encode(["error" => "Database connection failed. Check db.php settings."]);
    exit;
}

$conn->set_charset("utf8mb4");
?>
