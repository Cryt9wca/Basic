<h1>Добавить пользователя</h1>
<p><a href='/admin'>Назад в админку</a></p>
<form action="/admin/save_user" method="post">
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
        <label for="email">Email:</label>
        <input type="email" id="email" name="email" required>
    </div>
    <div>
        <input type="submit" value="Создать">
    </div>
</form>
