<?php
if (PHP_SAPI === 'cli-server' && parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) === '/css/style.css') {
    return false;
}

ob_start();
try {
    require 'core/init.php';
    require 'app/__header.php';
    require 'app/__router.php';
    require 'app/__footer.php';
} catch (Throwable $e) {
    error_log($e->getMessage());
    http_response_code(500);
    echo 'Не удалось выполнить операцию. Проверьте подключение к базе и введённые данные.';
}
