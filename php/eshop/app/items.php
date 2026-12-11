<?php $sum = 0; ?>
<div class="scroll">
<table>
<tr>
    <th>№</th><th>Название</th><th>Автор</th><th>Год издания</th>
    <th>Цена, руб.</th><th>Количество</th>
    <?php if ($path === '/basket'): ?><th></th><?php endif; ?>
</tr>
<?php foreach ($items as $i => $book): ?>
    <?php $sum += $book->price * $book->quantity; ?>
    <tr>
        <td><?= $i + 1 ?></td>
        <td><?= h($book->title) ?></td>
        <td><?= h($book->author) ?></td>
        <td><?= $book->pubyear ?></td>
        <td><?= $book->price ?></td>
        <td><?= $book->quantity ?></td>
        <?php if ($path === '/basket'): ?>
        <td>
            <form action="/remove_item_from_basket" method="post">
                <input type="hidden" name="token" value="<?= $_SESSION['token'] ?>">
                <button name="id" value="<?= $book->id ?>">Удалить</button>
            </form>
        </td>
        <?php endif; ?>
    </tr>
<?php endforeach; ?>
</table>
</div>
<p><b>Итого <?= number_format($sum, 2, ',', ' ') ?> руб.</b></p>
