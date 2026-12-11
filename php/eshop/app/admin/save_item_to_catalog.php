<?php
$book = new Book();
$book->title = field('title');
$book->author = field('author');
$book->pubyear = field('pubyear');
$book->price = str_replace(',', '.', field('price'));

if ($book->title === '' || $book->author === '' || !preg_match('/^[1-9][0-9]{0,3}$/', $book->pubyear)
    || !preg_match('/^[0-9]{1,8}(\.[0-9]{1,2})?$/', $book->price) || $book->price <= 0) {
    $_SESSION['message'] = 'Проверьте название, автора, год и цену.';
} else {
    Eshop::addItemToCatalog($book);
    $_SESSION['message'] = 'Книга добавлена.';
}
redirect('/admin/add_item_to_catalog');
