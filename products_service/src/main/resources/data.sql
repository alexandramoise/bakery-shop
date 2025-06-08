INSERT INTO products (id, name, description, price) VALUES (1,'Ecler', 'Ecler cu cremă de vanilie și ciocolată', 8.5);
INSERT INTO products (id, name, description, price) VALUES (2, 'Tort de ciocolată', 'Tort cu blat pufos și cremă intensă de ciocolată', 55.0);
INSERT INTO products (id, name, description, price) VALUES (3, 'Fursecuri cu migdale', 'Fursecuri crocante cu migdale și vanilie', 12.0);
INSERT INTO products (id, name, description, price) VALUES (4, 'Amandină', 'Prăjitură însiropată cu ciocolată', 12.0);

ALTER TABLE products ALTER COLUMN id RESTART WITH 5;