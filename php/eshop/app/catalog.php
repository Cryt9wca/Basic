<h1>Каталог товаров</h1>
<div class="scroll">
<table>
<tr>
    <th>Название</th><th>Автор</th><th>Год издания</th><th>Цена, руб.</th><th></th>
</tr>
<?php foreach (Eshop::getItemsFromCatalog() as $book): ?>
<tr>
    <td><?= h($book->title) ?></td>
    <td><?= h($book->author) ?></td>
    <td><?= $book->pubyear ?></td>
    <td><?= $book->price ?></td>
    <td>
        <form action="/add_item_to_basket" method="post">
            <input type="hidden" name="token" value="<?= $_SESSION['token'] ?>">
            <button name="id" value="<?= $book->id ?>">В корзину</button>
        </form>
    </td>
</tr>
<?php endforeach; ?>
</table>
</div>
