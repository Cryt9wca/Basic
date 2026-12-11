<?php
$user = new User();
$user->login = field('login');
$user->password = $_POST['password'] ?? '';
if (is_string($user->password) && Eshop::logIn($user)) {
    redirect('/admin');
}
$_SESSION['message'] = 'Неверный логин или пароль.';
redirect('/enter');
