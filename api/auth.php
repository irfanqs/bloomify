<?php
// API endpoint untuk autentikasi via AJAX
header('Content-Type: application/json');

@include '../config.php';
@include '../auth_functions.php';

start_secure_session();

$action = $_POST['action'] ?? $_GET['action'] ?? '';

switch($action) {
    case 'login':
        handleLogin();
        break;
    case 'register':
        handleRegister();
        break;
    case 'logout':
        handleLogout();
        break;
    case 'check_session':
        handleCheckSession();
        break;
    default:
        echo json_encode(['success' => false, 'message' => 'Invalid action']);
}

function handleLogin() {
    global $conn;
    
    $email = sanitize_input($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';
    
    if(empty($email) || empty($password)){
        echo json_encode(['success' => false, 'message' => 'Please fill in all fields!']);
        return;
    }
    
    if(!validate_email($email)){
        echo json_encode(['success' => false, 'message' => 'Invalid email format!']);
        return;
    }
    
    $stmt = $conn->prepare("SELECT id, name, email, password, user_type FROM user_form WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if($result->num_rows > 0){
        $row = $result->fetch_assoc();
        $password_valid = false;
        
        if(password_verify($password, $row['password'])){
            $password_valid = true;
        } elseif($row['password'] === md5($password)){
            $password_valid = true;
            $new_hash = hash_password($password);
            $update_stmt = $conn->prepare("UPDATE user_form SET password = ? WHERE id = ?");
            $update_stmt->bind_param("si", $new_hash, $row['id']);
            $update_stmt->execute();
            $update_stmt->close();
        }
        
        if($password_valid){
            $_SESSION['user_id'] = $row['id'];
            $_SESSION['user_name'] = $row['name'];
            $_SESSION['user_email'] = $row['email'];
            $_SESSION['user_type'] = $row['user_type'];
            $_SESSION['login_time'] = time();
            
            regenerate_session();
            
            echo json_encode([
                'success' => true, 
                'message' => 'Login successful!',
                'user' => [
                    'id' => $row['id'],
                    'name' => $row['name'],
                    'email' => $row['email'],
                    'user_type' => $row['user_type']
                ]
            ]);
        } else {
            echo json_encode(['success' => false, 'message' => 'Incorrect email or password!']);
        }
    } else {
        echo json_encode(['success' => false, 'message' => 'Incorrect email or password!']);
    }
    
    $stmt->close();
}

function handleRegister() {
    global $conn;
    
    $name = sanitize_input($_POST['name'] ?? '');
    $email = sanitize_input($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';
    $cpassword = $_POST['cpassword'] ?? '';
    $user_type = 'user';
    
    if(empty($name) || empty($email) || empty($password) || empty($cpassword)){
        echo json_encode(['success' => false, 'message' => 'Please fill in all fields!']);
        return;
    }
    
    if(!validate_email($email)){
        echo json_encode(['success' => false, 'message' => 'Invalid email format!']);
        return;
    }
    
    if(!validate_password($password)){
        echo json_encode(['success' => false, 'message' => 'Password must be at least 6 characters!']);
        return;
    }
    
    if($password !== $cpassword){
        echo json_encode(['success' => false, 'message' => 'Passwords do not match!']);
        return;
    }
    
    $stmt = $conn->prepare("SELECT id FROM user_form WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if($result->num_rows > 0){
        echo json_encode(['success' => false, 'message' => 'Email already registered!']);
    } else {
        $hashed_password = hash_password($password);
        $insert_stmt = $conn->prepare("INSERT INTO user_form(name, email, password, user_type) VALUES(?, ?, ?, ?)");
        $insert_stmt->bind_param("ssss", $name, $email, $hashed_password, $user_type);
        
        if($insert_stmt->execute()){
            echo json_encode([
                'success' => true, 
                'message' => 'Registration successful! Please login.'
            ]);
        } else {
            echo json_encode(['success' => false, 'message' => 'Registration failed. Please try again.']);
        }
        
        $insert_stmt->close();
    }
    
    $stmt->close();
}

function handleLogout() {
    logout_user();
    echo json_encode(['success' => true, 'message' => 'Logged out successfully!']);
}

function handleCheckSession() {
    if(is_logged_in()){
        echo json_encode([
            'logged_in' => true,
            'user' => [
                'id' => $_SESSION['user_id'],
                'name' => $_SESSION['user_name'],
                'email' => $_SESSION['user_email'],
                'user_type' => $_SESSION['user_type']
            ]
        ]);
    } else {
        echo json_encode(['logged_in' => false]);
    }
}
?>
