<?php
$order = new Order();
$order->id = Basket::$id;
$order->items = Eshop::getItemsFromBasket();
$order->customer = field('customer');
$order->email = field('email');
$order->phone = field('phone');
$order->address = field('address');

if (!$order->items) {
    redirect('/basket');
}
if ($order->customer === '' || !filter_var($order->email, FILTER_VALIDATE_EMAIL)
    || !preg_match('/^[+0-9 ()-]{5,32}$/', $order->phone) || !preg_match('/\d/', $order->phone)
    || $order->address === '') {
    $_SESSION['message'] = 'Проверьте данные для доставки.';
    redirect('/create_order');
}
Eshop::saveOrder($order);
$_SESSION['message'] = 'Заказ принят. Номер заказа - ' . $order->id;
redirect('/catalog');
