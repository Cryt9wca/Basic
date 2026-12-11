<?php
class Eshop
{
    private static PDO $db;

    static function init(array $db)
    {
        $dsn = "mysql:host={$db['HOST']};port={$db['PORT']};dbname={$db['NAME']};charset=utf8mb4";
        self::$db = new PDO($dsn, $db['USER'], $db['PASS'], [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION
        ]);
    }

    // Закрываем курсор перед следующим вызовом процедуры.
    private static function call($sql, $params = [], $class = null)
    {
        $stmt = self::$db->prepare($sql);
        $stmt->execute($params);
        $rows = $class ? $stmt->fetchAll(PDO::FETCH_CLASS, $class) : [];
        $stmt->closeCursor();
        return $rows;
    }

    static function addItemToCatalog(Book $book)
    {
        self::call('CALL spAddItemToCatalog(?,?,?,?)',
            [$book->title, $book->author, $book->price, $book->pubyear]);
    }

    static function getItemsFromCatalog(): Iterator
    {
        return new ArrayIterator(self::call('CALL spGetCatalog()', [], Book::class));
    }

    static function addItemToBasket(int $id)
    {
        if (self::call('CALL spGetItemsForBasket(?)', [$id], Book::class)) {
            Basket::add($id);
        }
    }

    static function removeItemFromBasket(int $id)
    {
        Basket::remove($id);
    }

    static function getItemsFromBasket(): array
    {
        $ids = implode(',', array_keys(Basket::$items));
        $books = self::call('CALL spGetItemsForBasket(?)', [$ids], Book::class);
        foreach ($books as $book) {
            $book->quantity = Basket::$items[$book->id];
        }
        return $books;
    }

    static function saveOrder(Order $order)
    {
        if (!$order->items) {
            throw new RuntimeException('Корзина пуста');
        }
        self::$db->beginTransaction();
        try {
            self::call('CALL spSaveOrder(?,?,?,?,?)',
                [$order->id, $order->customer, $order->email, $order->phone, $order->address]);
            foreach ($order->items as $book) {
                self::call('CALL spSaveOrderedItems(?,?,?)', [$order->id, $book->id, $book->quantity]);
            }
            self::$db->commit();
        } catch (Throwable $e) {
            self::$db->rollBack();
            throw $e;
        }
        Basket::create();
    }

    static function getOrders(): Iterator
    {
        $orders = self::call('CALL spGetOrders()', [], Order::class);
        foreach ($orders as $order) {
            $order->items = self::call('CALL spGetOrderedItems(?)', [$order->id], Book::class);
        }
        return new ArrayIterator($orders);
    }

    static function createHash(string $password): string
    {
        return password_hash($password, PASSWORD_DEFAULT);
    }

    static function userAdd(User $user)
    {
        self::call('CALL spSaveAdmin(?,?,?)', [$user->login, self::createHash($user->password), $user->email]);
    }

    static function userGet(User $user): ?User
    {
        $rows = self::call('CALL spGetAdmin(?)', [$user->login], User::class);
        return $rows[0] ?? null;
    }

    static function userCheck(User $user): bool
    {
        return self::userGet($user) !== null;
    }

    static function isAdmin(): bool
    {
        return isset($_SESSION['admin']);
    }

    static function logIn(User $user): bool
    {
        $admin = self::userGet($user);
        if (!$admin || !password_verify($user->password, $admin->password)) {
            return false;
        }
        session_regenerate_id(true);
        $_SESSION['admin'] = $admin->login;
        return true;
    }

    static function logOut()
    {
        unset($_SESSION['admin']);
        session_regenerate_id(true);
    }
}
