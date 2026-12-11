<?php
$user = new User();
$user->login = field('login');
$user->email = field('email');
$user->password = $_POST['password'] ?? '';

if ($user->login === '' || !filter_var($user->email, FILTER_VALIDATE_EMAIL)
    || !is_string($user->password) || $user->password === '') {
    $_SESSION['message'] = 'Заполните все поля правильно.';
} elseif (Eshop::userCheck($user)) {
    $_SESSION['message'] = 'Такой логин уже занят.';
} else {
    Eshop::userAdd($user);
    $_SESSION['message'] = 'Администратор создан.';
}
redirect('/admin/create_user');
