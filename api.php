<?php
header("Content-Type: application/json; charset=utf-8");
require_once "db.php";

$method = $_SERVER["REQUEST_METHOD"];

function respond($data, $status = 200) {
    http_response_code($status);
    echo json_encode($data);
    exit;
}

function readStudentInput() {
    $data = json_decode(file_get_contents("php://input"), true);
    if (!is_array($data)) {
        respond(["error" => "Invalid JSON request body."], 400);
    }

    $name = trim($data["name"] ?? "");
    $email = trim($data["email"] ?? "");
    $course = trim($data["course"] ?? "");

    if ($name === "" || $course === "" || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        respond(["error" => "Enter a name, a valid email, and a course."], 400);
    }

    if (strlen($name) > 100 || strlen($email) > 100 || strlen($course) > 100) {
        respond(["error" => "Each field must be 100 characters or fewer."], 400);
    }

    return [$name, $email, $course];
}

try {
    if ($method === "GET") {
        $result = $conn->query("SELECT id, name, email, course FROM students ORDER BY id DESC");
        $students = [];
        while ($row = $result->fetch_assoc()) {
            $students[] = $row;
        }
        respond($students);
    }

    if ($method === "POST") {
        [$name, $email, $course] = readStudentInput();
        $stmt = $conn->prepare("INSERT INTO students (name, email, course) VALUES (?, ?, ?)");
        $stmt->bind_param("sss", $name, $email, $course);
        $stmt->execute();
        respond(["message" => "Student added successfully.", "id" => $stmt->insert_id], 201);
    }

    if ($method === "PUT") {
        $id = filter_input(INPUT_GET, "id", FILTER_VALIDATE_INT);
        if (!$id || $id < 1) respond(["error" => "A valid student ID is required."], 400);
        [$name, $email, $course] = readStudentInput();
        $stmt = $conn->prepare("UPDATE students SET name = ?, email = ?, course = ? WHERE id = ?");
        $stmt->bind_param("sssi", $name, $email, $course, $id);
        $stmt->execute();
        if ($stmt->affected_rows === 0) {
            $check = $conn->prepare("SELECT id FROM students WHERE id = ?");
            $check->bind_param("i", $id);
            $check->execute();
            if ($check->get_result()->num_rows === 0) respond(["error" => "Student not found."], 404);
        }
        respond(["message" => "Student updated successfully."]);
    }

    if ($method === "DELETE") {
        $id = filter_input(INPUT_GET, "id", FILTER_VALIDATE_INT);
        if (!$id || $id < 1) respond(["error" => "A valid student ID is required."], 400);
        $stmt = $conn->prepare("DELETE FROM students WHERE id = ?");
        $stmt->bind_param("i", $id);
        $stmt->execute();
        if ($stmt->affected_rows === 0) respond(["error" => "Student not found."], 404);
        respond(["message" => "Student deleted successfully."]);
    }

    header("Allow: GET, POST, PUT, DELETE");
    respond(["error" => "Method not allowed."], 405);

} catch (Throwable $e) {
    error_log($e->getMessage());
    respond(["error" => "A server error occurred. Check the PHP error log."], 500);
} finally {
    if (isset($conn) && $conn instanceof mysqli) {
        $conn->close();
    }
}
?>
