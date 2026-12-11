<h1>Поступившие заказы</h1>
<a href="/admin">Назад в админку</a>
<?php $orders = Eshop::getOrders(); ?>
<?php if (!count($orders)): ?>
    <p>Заказов пока нет.</p>
<?php endif; ?>
<?php foreach ($orders as $order): ?>
    <hr>
    <h2>Заказ № <?= h($order->id) ?></h2>
    <p>Заказчик - <?= h($order->customer) ?></p>
    <p>Email - <?= h($order->email) ?></p>
    <p>Телефон - <?= h($order->phone) ?></p>
    <p>Адрес доставки - <?= h($order->address) ?></p>
    <p>Дата заказа - <?= h($order->created) ?></p>
    <?php $items = $order->items; require __DIR__ . '/../items.php'; ?>
<?php endforeach; ?>
