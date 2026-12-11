CREATE DATABASE IF NOT EXISTS eshop CHARACTER SET utf8mb4;
USE eshop;

CREATE TABLE catalog (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    pubyear SMALLINT NOT NULL
);

CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id CHAR(32) NOT NULL UNIQUE,
    customer VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(32) NOT NULL,
    address VARCHAR(500) NOT NULL,
    created DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE ordered_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id CHAR(32) NOT NULL,
    item_id INT NOT NULL,
    quantity INT NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(order_id),
    FOREIGN KEY (item_id) REFERENCES catalog(id)
);

CREATE TABLE admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    login VARCHAR(80) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    created DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE PROCEDURE spAddItemToCatalog(p_title VARCHAR(255), p_author VARCHAR(255), p_price DECIMAL(10,2), p_year SMALLINT)
    INSERT INTO catalog (title, author, price, pubyear) VALUES (p_title, p_author, p_price, p_year);

CREATE PROCEDURE spGetCatalog()
    SELECT * FROM catalog ORDER BY id;

CREATE PROCEDURE spGetItemsForBasket(p_ids TEXT)
    SELECT * FROM catalog WHERE FIND_IN_SET(id, p_ids);

CREATE PROCEDURE spSaveOrder(p_id CHAR(32), p_name VARCHAR(255), p_email VARCHAR(255), p_phone VARCHAR(32), p_address VARCHAR(500))
    INSERT INTO orders (order_id, customer, email, phone, address)
    VALUES (p_id, p_name, p_email, p_phone, p_address);

CREATE PROCEDURE spSaveOrderedItems(p_id CHAR(32), p_item INT, p_quantity INT)
    INSERT INTO ordered_items (order_id, item_id, quantity) VALUES (p_id, p_item, p_quantity);

CREATE PROCEDURE spGetOrders()
    SELECT order_id AS id, customer, email, phone, address, created FROM orders ORDER BY orders.id DESC;

CREATE PROCEDURE spGetOrderedItems(p_id CHAR(32))
    SELECT c.*, i.quantity FROM ordered_items i
    JOIN catalog c ON c.id = i.item_id WHERE i.order_id = p_id;

CREATE PROCEDURE spSaveAdmin(p_login VARCHAR(80), p_password VARCHAR(255), p_email VARCHAR(255))
    INSERT INTO admins (login, password, email) VALUES (p_login, p_password, p_email);

CREATE PROCEDURE spGetAdmin(p_login VARCHAR(80))
    SELECT * FROM admins WHERE login = p_login;

CALL spAddItemToCatalog('Капитанская дочка', 'Александр Пушкин', 350, 1836);
CALL spAddItemToCatalog('Отцы и дети', 'Иван Тургенев', 420, 1862);
CALL spAddItemToCatalog('Мастер и Маргарита', 'Михаил Булгаков', 590, 1967);
