<?php
@include 'auth_functions.php';

start_secure_session();

// Logout user
logout_user();

// Redirect ke login page
header('Location: login_form.php?logout=success');
exit();
?>
