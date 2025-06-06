INSERT INTO users (id, username, password, role) VALUES
                                                     (1, 'admin_1', 'admin123', 'ADMIN'),
                                                     (2, 'customer_1', 'password123', 'CUSTOMER');

ALTER TABLE users ALTER COLUMN id RESTART WITH 3;
