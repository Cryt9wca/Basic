<?php if (!Eshop::getItemsFromBasket()) redirect('/basket'); ?>
<h1>Оформление заказа</h1>
<p>Вернуться в <a href='/catalog'>каталог</a></p>
<form action="/save_order" method="post">
    <input type="hidden" name="token" value="<?= $_SESSION['token'] ?>">
    <div>
        <label for="customer">Заказчик:</label>
        <input type="text" id="customer" name="customer" required />
    </div>
    <div>
        <label for="email">Email заказчика:</label>
        <input type="email" id="email" name="email" required />
    </div>
    <div>
        <label for="phone">Телефон для связи:</label>
        <input type="tel" id="phone" name="phone" required />
    </div>
    <div>
        <label for="address">Адрес доставки:</label>
        <input type="text" id="address" name="address" required />
    </div>
    <div>
        <input type="submit" value="Заказать" />
    </div>
</form>
