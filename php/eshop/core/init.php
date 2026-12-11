<?php
spl_autoload_register(function ($class) {
    require __DIR__ . "/$class.class.php";
});

define('DB', [
    'HOST' => getenv('DB_HOST') ?: '127.0.0.1',
    'PORT' => getenv('DB_PORT') ?: 3306,
    'USER' => getenv('DB_USER') ?: 'root',
    'PASS' => getenv('DB_PASS') ?: '',
    'NAME' => 'eshop'
]);

function redirect($url)
{
    header("Location: $url");
    exit;
}

function h($value)
{
    return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
}

function field($name)
{
    $value = $_POST[$name] ?? '';
    return is_string($value) ? Cleaner::str($value) : '';
}

Eshop::init(DB);
if (PHP_SAPI === 'cli') {
    return;
}

session_start(['cookie_samesite' => 'Lax', 'cookie_httponly' => true]);
Basket::init();
$path = rtrim(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), '/');
if (str_starts_with($path, '/admin') && !Eshop::isAdmin()) {
    redirect('/enter');
}

$_SESSION['token'] ??= bin2hex(random_bytes(16));
if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['token'] ?? '') !== $_SESSION['token']) {
    http_response_code(403);
    exit('Обновите страницу и повторите отправку формы.');
}
