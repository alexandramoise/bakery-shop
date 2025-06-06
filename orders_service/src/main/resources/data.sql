INSERT INTO orders (id, user_id, order_date, total_price)
VALUES
    (1, 1, NOW(), 34.0),
    (2, 2, NOW(), 17.0);

INSERT INTO order_items (id, order_id, product_id, quantity, unit_price)
VALUES
    (1, 1, 2, 2, 8.5),
    (2, 1, 3, 1, 17.0),
    (3, 2, 1, 2, 8.5);

INSERT INTO order_items (id, order_id, product_id, quantity, unit_price) VALUES
                                                                        (4, 1, 2, 2, 20.0),
                                                                        (5, 1, 3, 1, 10.0);

ALTER TABLE orders ALTER COLUMN id RESTART WITH 3;
ALTER TABLE order_items ALTER COLUMN id RESTART WITH 6;