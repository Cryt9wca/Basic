<?php
session_start();
$result = '';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    if (isset($_SESSION['captcha']) && $_SESSION['captcha'] === ($_POST['code'] ?? '')) {
        $result = 'Правильно';
    } else {
        $result = 'Неправильно';
    }
}

$chars = '23456789abcdefghkmnpqrstuvwxyz';
$code = '';
$image = imagecreatetruecolor(210, 56);
imagefill($image, 0, 0, 0xfff9cd);

// Цветные точки на фоне
for ($i = 0; $i < 3000; $i++) {
    imagesetpixel($image, rand(0, 209), rand(0, 55), rand(0, 0xffffff));
}

// В файле каждый символ занимает 40 на 48 пикселей (шрифт 28 пт)
$letters = imagecreatefrompng(__DIR__ . '/letters.png');
for ($i = 0; $i < 5; $i++) {
    $n = random_int(0, strlen($chars) - 1);
    $code .= $chars[$n];
    $x = 5 + $i * 40;
    imagecopy($image, $letters, $x, rand(0, 8), $n * 40, 0, 40, 48);
}
$_SESSION['captcha'] = $code;

// Сохраняем картинку в памяти
ob_start();
imagepng($image);
$picture = base64_encode(ob_get_clean());
?>
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Регистрация</title>
    <style>
        body { font: 16px Arial, sans-serif; background: #f3f6fa; color: #182338; }
        main { max-width: 290px; margin: 10vh auto; padding: 28px; background: white; border-radius: 14px; }
        h1 { margin: 0 0 24px; font-size: 28px; }
        img { display: block; margin-bottom: 20px; border-radius: 5px; }
        input, button { box-sizing: border-box; width: 100%; padding: 11px; font: inherit; border-radius: 6px; }
        input { border: 1px solid #919bad; margin: 8px 0 14px; }
        button { background: #2355bb; color: white; border: 0; cursor: pointer; }
        button:hover { background: #194397; }
    </style>
</head>
<body>
<main>
    <h1>Регистрация</h1>
    <form method="post">
        <img src="data:image/png;base64,<?= $picture ?>" alt="Код из пяти символов">
        <label for="code">Введите строку с картинки</label>
        <input id="code" name="code" maxlength="5" autocomplete="off" autocapitalize="off" required>
        <button>Проверить</button>
    </form>
    <?php if ($result != ''): ?>
        <p role="status"><?= $result ?></p>
    <?php endif; ?>
</main>
</body>
</html>
