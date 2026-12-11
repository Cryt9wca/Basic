<h1>Добавить товар в каталог</h1>
<p><a href='/admin'>Назад в админку</a></p>
<form action="/admin/save_item_to_catalog" method="post">
    <input type="hidden" name="token" value="<?= $_SESSION['token'] ?>">
    <div>
        <label for="title">Название:</label>
        <input type="text" id="title" name="title" required>
    </div>
    <div>
        <label for="author">Автор:</label>
        <input type="text" id="author" name="author" required>
    </div>
    <div>
        <label for="pubyear">Год издания:</label>
        <input type="text" id="pubyear" name="pubyear" required maxlength="4">
    </div>
    <div>
        <label for="price">Цена (руб.):</label>
        <input type="text" id="price" name="price" required maxlength="11">
    </div>
    <div>
        <input type="submit" value="Добавить">
    </div>
</form>
