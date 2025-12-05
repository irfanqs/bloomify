<?php
// --- BAGIAN PERTAMA: PHP CODE ---
@include 'config.php';
@include 'auth_functions.php';

start_secure_session();
redirect_if_logged_in(); // Redirect jika sudah login

$error = [];
$success = '';

if(isset($_POST['submit'])){
    
    $name = sanitize_input($_POST['name']);
    $email = sanitize_input($_POST['email']);
    $password = $_POST['password'];
    $cpassword = $_POST['cpassword'];
    $user_type = 'user'; // Default user type
    
    // Validasi input
    if(empty($name) || empty($email) || empty($password) || empty($cpassword)){
        $error[] = 'Please fill in all fields!';
    } elseif(!validate_email($email)){
        $error[] = 'Invalid email format!';
    } elseif(!validate_password($password)){
        $error[] = 'Password must be at least 6 characters!';
    } elseif($password !== $cpassword){
        $error[] = 'Passwords do not match!';
    } else {
        // Cek apakah email sudah terdaftar menggunakan prepared statement
        $stmt = $conn->prepare("SELECT id FROM user_form WHERE email = ?");
        $stmt->bind_param("s", $email);
        $stmt->execute();
        $result = $stmt->get_result();
        
        if($result->num_rows > 0){
            $error[] = 'Email already registered! Please use a different email.';
        } else {
            // Hash password dengan bcrypt
            $hashed_password = hash_password($password);
            
            // Insert user baru dengan prepared statement
            $insert_stmt = $conn->prepare("INSERT INTO user_form(name, email, password, user_type) VALUES(?, ?, ?, ?)");
            $insert_stmt->bind_param("ssss", $name, $email, $hashed_password, $user_type);
            
            if($insert_stmt->execute()){
                $success = 'Registration successful! Redirecting to login...';
                // Redirect setelah 2 detik
                header("refresh:2;url=login_form.php");
            } else {
                $error[] = 'Registration failed. Please try again.';
            }
            
            $insert_stmt->close();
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
    <title>Register - Bloomify</title>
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
        
        <h3>Join Bloomify!</h3>
        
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
            <i class="fas fa-user"></i>
            <input type="text" name="name" required placeholder="Enter your full name" value="<?php echo isset($_POST['name']) ? htmlspecialchars($_POST['name']) : ''; ?>">
        </div>
        
        <div class="input-group">
            <i class="fas fa-envelope"></i>
            <input type="email" name="email" required placeholder="Enter your email" value="<?php echo isset($_POST['email']) ? htmlspecialchars($_POST['email']) : ''; ?>">
        </div>
        
        <div class="input-group">
            <i class="fas fa-lock"></i>
            <input type="password" name="password" required placeholder="Create password (min. 6 characters)" id="password">
            <i class="fas fa-eye toggle-password" onclick="togglePassword('password', this)"></i>
        </div>
        
        <div class="input-group">
            <i class="fas fa-lock"></i>
            <input type="password" name="cpassword" required placeholder="Confirm password" id="cpassword">
            <i class="fas fa-eye toggle-password" onclick="togglePassword('cpassword', this)"></i>
        </div>
        
        <input type="submit" name="submit" value="Register Now" class="form-btn">
        <p>Already have an account? <a href="login_form.php">Login now</a></p>
        <p><a href="home_page.html" class="back-home">← Back to Home</a></p>
   </form>
</div> 

<script>
function togglePassword(inputId, icon) {
    const passwordInput = document.getElementById(inputId);
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Validasi real-time password match
document.addEventListener('DOMContentLoaded', function() {
    const password = document.getElementById('password');
    const cpassword = document.getElementById('cpassword');
    
    cpassword.addEventListener('input', function() {
        if (this.value !== password.value && this.value !== '') {
            this.setCustomValidity('Passwords do not match');
            this.style.borderColor = '#e74c3c';
        } else {
            this.setCustomValidity('');
            this.style.borderColor = '';
        }
    });
    
    password.addEventListener('input', function() {
        if (cpassword.value !== '' && this.value !== cpassword.value) {
            cpassword.setCustomValidity('Passwords do not match');
            cpassword.style.borderColor = '#e74c3c';
        } else {
            cpassword.setCustomValidity('');
            cpassword.style.borderColor = '';
        }
    });
});
</script> 
    
</body>
</html>