<?php
// Newsletter Subscription API
header('Content-Type: application/json');

require_once '../config.php';
require_once '../auth_functions.php';

start_secure_session();

$action = $_POST['action'] ?? $_GET['action'] ?? '';

switch($action) {
    case 'subscribe':
        handleSubscribe();
        break;
    case 'unsubscribe':
        handleUnsubscribe();
        break;
    case 'check':
        handleCheckSubscription();
        break;
    default:
        echo json_encode(['success' => false, 'message' => 'Invalid action']);
}

function handleSubscribe() {
    global $conn;
    
    $email = sanitize_input($_POST['email'] ?? '');
    
    // Validate email
    if(empty($email) || !validate_email($email)) {
        echo json_encode(['success' => false, 'message' => 'Email tidak valid']);
        return;
    }
    
    try {
        // Check if already subscribed
        $stmt = $conn->prepare("SELECT id, status FROM newsletter_subscribers WHERE email = ?");
        $stmt->bind_param("s", $email);
        $stmt->execute();
        $result = $stmt->get_result();
        
        if($result->num_rows > 0) {
            $row = $result->fetch_assoc();
            
            if($row['status'] == 'active') {
                echo json_encode([
                    'success' => false, 
                    'message' => 'Email ini sudah terdaftar newsletter'
                ]);
                return;
            } else {
                // Reactivate subscription
                $stmt = $conn->prepare("UPDATE newsletter_subscribers SET status = 'active' WHERE email = ?");
                $stmt->bind_param("s", $email);
                $stmt->execute();
                
                echo json_encode([
                    'success' => true,
                    'message' => 'Newsletter subscription berhasil diaktifkan kembali!'
                ]);
                return;
            }
        }
        
        // Insert new subscription
        $stmt = $conn->prepare("INSERT INTO newsletter_subscribers (email, status) VALUES (?, 'active')");
        $stmt->bind_param("s", $email);
        
        if($stmt->execute()) {
            echo json_encode([
                'success' => true,
                'message' => 'Terima kasih! Anda telah berlangganan newsletter Bloomify'
            ]);
        } else {
            echo json_encode([
                'success' => false,
                'message' => 'Gagal mendaftar newsletter. Silakan coba lagi.'
            ]);
        }
        
    } catch(Exception $e) {
        echo json_encode([
            'success' => false,
            'message' => 'Terjadi kesalahan sistem. Silakan coba lagi.',
            'error' => $e->getMessage() // Untuk debugging
        ]);
        error_log("Newsletter subscribe error: " . $e->getMessage());
    }
}

function handleUnsubscribe() {
    global $conn;
    
    $email = sanitize_input($_POST['email'] ?? '');
    
    if(empty($email) || !validate_email($email)) {
        echo json_encode(['success' => false, 'message' => 'Email tidak valid']);
        return;
    }
    
    try {
        $stmt = $conn->prepare("UPDATE newsletter_subscribers SET is_active = 0, unsubscribed_at = NOW() WHERE email = ? AND is_active = 1");
        $stmt->bind_param("s", $email);
        $stmt->execute();
        
        if($stmt->affected_rows > 0) {
            echo json_encode([
                'success' => true,
                'message' => 'Anda telah berhenti berlangganan newsletter'
            ]);
        } else {
            echo json_encode([
                'success' => false,
                'message' => 'Email tidak ditemukan dalam daftar newsletter'
            ]);
        }
        
    } catch(Exception $e) {
        echo json_encode([
            'success' => false,
            'message' => 'Terjadi kesalahan. Silakan coba lagi.'
        ]);
        error_log("Newsletter unsubscribe error: " . $e->getMessage());
    }
}

function handleCheckSubscription() {
    global $conn;
    
    $email = sanitize_input($_GET['email'] ?? '');
    
    if(empty($email) || !validate_email($email)) {
        echo json_encode(['success' => false, 'message' => 'Email tidak valid']);
        return;
    }
    
    try {
        $stmt = $conn->prepare("SELECT is_active FROM newsletter_subscribers WHERE email = ?");
        $stmt->bind_param("s", $email);
        $stmt->execute();
        $result = $stmt->get_result();
        
        if($result->num_rows > 0) {
            $row = $result->fetch_assoc();
            echo json_encode([
                'success' => true,
                'subscribed' => ($row['is_active'] == 1)
            ]);
        } else {
            echo json_encode([
                'success' => true,
                'subscribed' => false
            ]);
        }
        
    } catch(Exception $e) {
        echo json_encode([
            'success' => false,
            'message' => 'Terjadi kesalahan'
        ]);
        error_log("Newsletter check error: " . $e->getMessage());
    }
}
?>
