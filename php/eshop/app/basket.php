<h1>Ваша корзина</h1>
<?php $items = Eshop::getItemsFromBasket(); ?>
<?php if ($items): ?>
    <?php require __DIR__ . '/items.php'; ?>
    <a class="button" href="/create_order">Оформить заказ</a>
<?php else: ?>
    <p>Корзина пуста. <a href="/catalog">Перейти в каталог</a></p>
<?php endif; ?>
