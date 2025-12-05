<?php
// File untuk fungsi-fungsi autentikasi

// Fungsi untuk sanitize input
function sanitize_input($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data);
    return $data;
}

// Fungsi untuk validasi email
function validate_email($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

// Fungsi untuk validasi password (minimal 6 karakter)
function validate_password($password) {
    return strlen($password) >= 6;
}

// Fungsi untuk hash password dengan bcrypt
function hash_password($password) {
    return password_hash($password, PASSWORD_BCRYPT);
}

// Fungsi untuk verify password
function verify_password($password, $hash) {
    return password_verify($password, $hash);
}

// Fungsi untuk generate session token
function generate_session_token() {
    return bin2hex(random_bytes(32));
}

// Fungsi untuk start secure session
function start_secure_session() {
    if (session_status() == PHP_SESSION_NONE) {
        ini_set('session.cookie_httponly', 1);
        ini_set('session.use_only_cookies', 1);
        ini_set('session.cookie_secure', 0); // Set to 1 if using HTTPS
        session_start();
    }
}

// Fungsi untuk regenerate session ID (mencegah session fixation)
function regenerate_session() {
    session_regenerate_id(true);
}

// Fungsi untuk check if user is logged in
function is_logged_in() {
    return isset($_SESSION['user_id']) && isset($_SESSION['user_email']);
}

// Fungsi untuk check if user is admin
function is_admin() {
    return isset($_SESSION['user_type']) && $_SESSION['user_type'] === 'admin';
}

// Fungsi untuk logout
function logout_user() {
    session_unset();
    session_destroy();
    setcookie(session_name(), '', time() - 3600, '/');
}

// Fungsi untuk mencegah login page diakses jika sudah login
function redirect_if_logged_in() {
    if (is_logged_in()) {
        if (is_admin()) {
            header('Location: admin_page.html');
        } else {
            header('Location: home_page.html');
        }
        exit();
    }
}

// Fungsi untuk require login (protect pages)
function require_login() {
    if (!is_logged_in()) {
        header('Location: login_form.php');
        exit();
    }
}

// Fungsi untuk require admin access
function require_admin() {
    if (!is_logged_in() || !is_admin()) {
        header('Location: login_form.php');
        exit();
    }
}
?>
