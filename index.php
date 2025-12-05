<?php
// Jika ada request langsung ke index.php, serve index.html
readfile('home_page.html');
exit();
?>