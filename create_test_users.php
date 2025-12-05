<?php
// File untuk create test users
@include 'config.php';
@include 'auth_functions.php';

echo "<h2>Creating Test Users...</h2>";

// Create Admin User
$admin_name = "Admin Bloomify";
$admin_email = "admin@bloomify.com";
$admin_password = hash_password("admin123"); // Password: admin123
$admin_type = "admin";

// Check if admin already exists
$check = $conn->prepare("SELECT id FROM user_form WHERE email = ?");
$check->bind_param("s", $admin_email);
$check->execute();
$result = $check->get_result();

if($result->num_rows == 0){
    $stmt = $conn->prepare("INSERT INTO user_form(name, email, password, user_type) VALUES(?, ?, ?, ?)");
    $stmt->bind_param("ssss", $admin_name, $admin_email, $admin_password, $admin_type);
    if($stmt->execute()){
        echo "<p style='color: green;'>✅ Admin user created successfully!</p>";
        echo "<p>Email: admin@bloomify.com<br>Password: admin123</p>";
    } else {
        echo "<p style='color: red;'>❌ Failed to create admin user</p>";
    }
    $stmt->close();
} else {
    echo "<p style='color: orange;'>⚠️ Admin user already exists!</p>";
}
$check->close();

echo "<br>";

// Create Regular User
$user_name = "Test User";
$user_email = "user@bloomify.com";
$user_password = hash_password("user123"); // Password: user123
$user_type = "user";

// Check if user already exists
$check2 = $conn->prepare("SELECT id FROM user_form WHERE email = ?");
$check2->bind_param("s", $user_email);
$check2->execute();
$result2 = $check2->get_result();

if($result2->num_rows == 0){
    $stmt2 = $conn->prepare("INSERT INTO user_form(name, email, password, user_type) VALUES(?, ?, ?, ?)");
    $stmt2->bind_param("ssss", $user_name, $user_email, $user_password, $user_type);
    if($stmt2->execute()){
        echo "<p style='color: green;'>✅ Regular user created successfully!</p>";
        echo "<p>Email: user@bloomify.com<br>Password: user123</p>";
    } else {
        echo "<p style='color: red;'>❌ Failed to create regular user</p>";
    }
    $stmt2->close();
} else {
    echo "<p style='color: orange;'>⚠️ Regular user already exists!</p>";
}
$check2->close();

echo "<br>";

// Display all users
echo "<h3>Current Users in Database:</h3>";
$all_users = $conn->query("SELECT id, name, email, user_type FROM user_form ORDER BY id");
echo "<table border='1' cellpadding='10' style='border-collapse: collapse;'>";
echo "<tr style='background: #f0f0f0;'><th>ID</th><th>Name</th><th>Email</th><th>User Type</th></tr>";
while($row = $all_users->fetch_assoc()){
    echo "<tr>";
    echo "<td>".$row['id']."</td>";
    echo "<td>".$row['name']."</td>";
    echo "<td>".$row['email']."</td>";
    echo "<td><strong>".$row['user_type']."</strong></td>";
    echo "</tr>";
}
echo "</table>";

echo "<br><br>";
echo "<p><a href='login_form.php' style='padding: 10px 20px; background: #E05780; color: white; text-decoration: none; border-radius: 5px;'>Go to Login Page</a></p>";

$conn->close();
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Create Test Users - Bloomify</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            padding: 40px;
            background: linear-gradient(135deg, #FADDE1 0%, #FFCAD4 100%);
            min-height: 100vh;
        }
        h2, h3 {
            color: #E05780;
        }
        table {
            background: white;
            margin-top: 20px;
        }
    </style>
</head>
<body>
</body>
</html>
