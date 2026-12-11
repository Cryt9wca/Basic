<h1>Вход в админку</h1>
<p>Вернуться в <a href='/catalog'>каталог</a></p>
<form action="/login" method="post">
    <input type="hidden" name="token" value="<?= $_SESSION['token'] ?>">
    <div>
        <label for="login">Логин:</label>
        <input type="text" id="login" name="login" required>
    </div>
    <div>
        <label for="password">Пароль:</label>
        <input type="password" id="password" name="password" required>
    </div>
    <div>
        <input type="submit" value="Войти">
    </div>
</form>
