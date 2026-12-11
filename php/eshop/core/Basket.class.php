<?php
class Basket
{
    public static $items = [];
    public static $id;

    static function init()
    {
        if (!self::read()) {
            self::create();
        }
    }

    static function create()
    {
        self::$id = bin2hex(random_bytes(16));
        self::$items = [];
        self::save();
    }

    static function read()
    {
        $data = json_decode((string)($_COOKIE['eshop'] ?? ''), true);
        $id = $data['order-id'] ?? null;
        if (!is_string($id) || !preg_match('/^[a-f0-9]{32}$/D', $id)) {
            return false;
        }
        self::$id = $id;
        unset($data['order-id']);
        foreach ($data as $key => $count) {
            if (is_int($key) && $key > 0 && is_int($count) && $count > 0 && $count <= 999) {
                self::$items[$key] = $count;
            }
        }
        return true;
    }

    static function save()
    {
        $data = ['order-id' => self::$id] + self::$items;
        setcookie('eshop', json_encode($data), [
            'expires' => time() + 30 * 86400, 'path' => '/', 'httponly' => true, 'samesite' => 'Lax'
        ]);
    }

    static function add(int $id)
    {
        self::$items[$id] = min(999, (self::$items[$id] ?? 0) + 1);
        self::save();
    }

    static function remove(int $id)
    {
        unset(self::$items[$id]);
        self::save();
    }
}
