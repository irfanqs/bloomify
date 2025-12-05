<?php

@include 'config.php';
@include 'auth_functions.php';

start_secure_session();
redirect_if_logged_in(); // Redirect jika sudah login

$error = [];
$success = '';

if(isset($_POST['submit'])){
    
    $email = sanitize_input($_POST['email']);
    $password = $_POST['password']; // Jangan di-sanitize, biarkan original untuk verification
    
    // Validasi input
    if(empty($email) || empty($password)){
        $error[] = 'Please fill in all fields!';
    } elseif(!validate_email($email)){
        $error[] = 'Invalid email format!';
    } else {
        // Gunakan prepared statement untuk keamanan
        $stmt = $conn->prepare("SELECT id, name, email, password, user_type FROM user_form WHERE email = ?");
        $stmt->bind_param("s", $email);
        $stmt->execute();
        $result = $stmt->get_result();
        
        if($result->num_rows > 0){
            $row = $result->fetch_assoc();
            
            // Cek apakah password menggunakan MD5 (password lama) atau bcrypt (password baru)
            $password_valid = false;
            
            // Coba verify dengan bcrypt dulu
            if(password_verify($password, $row['password'])){
                $password_valid = true;
            } 
            // Fallback ke MD5 untuk password lama
            elseif($row['password'] === md5($password)){
                $password_valid = true;
                
                // Update password lama ke bcrypt untuk keamanan
                $new_hash = hash_password($password);
                $update_stmt = $conn->prepare("UPDATE user_form SET password = ? WHERE id = ?");
                $update_stmt->bind_param("si", $new_hash, $row['id']);
                $update_stmt->execute();
                $update_stmt->close();
            }
            
            if($password_valid){
                // Set session variables
                $_SESSION['user_id'] = $row['id'];
                $_SESSION['user_name'] = $row['name'];
                $_SESSION['user_email'] = $row['email'];
                $_SESSION['user_type'] = $row['user_type'];
                $_SESSION['login_time'] = time();
                
                // Regenerate session ID untuk keamanan
                regenerate_session();
                
                // Redirect berdasarkan user type
                if($row['user_type'] == 'admin'){
                    header('location:admin_page.html');
                    exit();
                } else {
                    header('location:home_page.html');
                    exit();
                }
            } else {
                $error[] = 'Incorrect email or password!';
            }
        } else {
            $error[] = 'Incorrect email or password!';
        }
        
        $stmt->close();
    }
}

?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - Bloomify</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="login_register.css">
</head>
<body>

<!-- Floating flower decorations -->
<div class="floating"><i class="fas fa-rose"></i></div>
<div class="floating"><i class="fas fa-sun"></i></div>
<div class="floating"><i class="fas fa-spa"></i></div>
<div class="floating"><i class="fas fa-leaf"></i></div>
<div class="floating"><i class="fas fa-feather-alt"></i></div>

<div class="form-container">
   <form action="" method="post">
        <div class="logo">
            <div class="logo-content">
                <i class="fas fa-seedling logo-icon"></i>
                <span>Bloomify</span>
            </div>
        </div>
        
        <h3>Welcome Back!</h3>
        
        <?php
        if(!empty($error)){
            foreach($error as $err){
                echo '<span class="error-msg">'.$err.'</span>';
            }
        }
        if(!empty($success)){
            echo '<span class="success-msg">'.$success.'</span>';
        }
        ?>
        
        <div class="input-group">
            <i class="fas fa-envelope"></i>
            <input type="email" name="email" required placeholder="Enter your email" value="<?php echo isset($_POST['email']) ? htmlspecialchars($_POST['email']) : ''; ?>">
        </div>
        
        <div class="input-group">
            <i class="fas fa-lock"></i>
            <input type="password" name="password" required placeholder="Enter your password" id="password">
            <i class="fas fa-eye toggle-password" onclick="togglePassword()"></i>
        </div>
        
        <input type="submit" name="submit" value="Login Now" class="form-btn">
        <p>Don't have an account? <a href="register_form.php">Register now</a></p>
        <p><a href="home_page.html" class="back-home">← Back to Home</a></p>
   </form>
</div> 

<script>
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.querySelector('.toggle-password');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}
</script> 
    
</body>
</html>