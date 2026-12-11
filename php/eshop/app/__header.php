<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Книжный магазин</title>
    <link rel="stylesheet" href="/css/style.css">
</head>
<body>
<nav>
    <a href="/catalog">Книжный магазин</a>
    <a href="/basket">Корзина (<?= array_sum(Basket::$items) ?>)</a>
    <a href="/admin">Админка</a>
</nav>
<?php if (isset($_SESSION['message'])): ?>
    <p class="message"><?= h($_SESSION['message']) ?></p>
    <?php unset($_SESSION['message']); ?>
<?php endif; ?>
