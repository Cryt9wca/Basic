<?php
if (PHP_SAPI !== 'cli') {
    exit;
}
require __DIR__ . '/init.php';

$user = new User();
echo "Логин: ";
$user->login = Cleaner::str(fgets(STDIN));
echo "Email: ";
$user->email = trim(fgets(STDIN));
echo "Пароль: ";
$user->password = rtrim(fgets(STDIN), "\r\n");

if ($user->login === '' || !filter_var($user->email, FILTER_VALIDATE_EMAIL) || $user->password === '') {
    exit("Заполните все поля правильно.\n");
}
if (Eshop::userCheck($user)) {
    exit("Такой логин занят.\n");
}
Eshop::userAdd($user);
echo "Администратор создан.\n";
