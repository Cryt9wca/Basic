<?php
if ($path === '' || $path === '/index.php') {
    redirect('/catalog');
}

$pages = [
    '/catalog', '/basket', '/create_order', '/enter', '/admin/orders',
    '/admin/add_item_to_catalog', '/admin/create_user'
];
$actions = [
    '/login', '/add_item_to_basket', '/remove_item_from_basket', '/save_order',
    '/admin/save_item_to_catalog', '/admin/save_user', '/admin/logout'
];

if ($path === '/admin') {
    require __DIR__ . '/admin/admin.php';
} elseif (in_array($path, $pages, true)) {
    require __DIR__ . $path . '.php';
} elseif (in_array($path, $actions, true) && $_SERVER['REQUEST_METHOD'] === 'POST') {
    require __DIR__ . $path . '.php';
} else {
    http_response_code(404);
    require __DIR__ . '/404.php';
}
