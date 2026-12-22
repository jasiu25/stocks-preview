-- Wipes both tables and resets the autoincrement counters to 1
TRUNCATE TABLE items, categories RESTART IDENTITY CASCADE;

INSERT INTO categories (id, name) VALUES
  (1, 'Electronics'),
  (2, 'Office Supplies'),
  (3, 'Kitchen'),
  (4, 'Cleaning'),
  (5, 'Tools');

INSERT INTO items (id, name, quantity, "categoryId", "lowThreshold") VALUES
  (1,  'USB-C Cable 1m',               45, 1, 20),
  (2,  'Wireless Mouse',               12, 1, 10),
  (3,  'HDMI Adapter',                  5, 1,  8),
  (4,  'Laptop Charger 65W',            8, 1,  8),
  (5,  'Bluetooth Keyboard',           17, 1,  5),
  (6,  'A4 Printer Paper (ream)',     120, 2, 50),
  (7,  'Ballpoint Pens (box)',         14, 2, 10),
  (8,  'Sticky Notes',                  3, 2, 10),
  (9,  'Stapler',                       9, 2,  3),
  (10, 'Whiteboard Markers',           30, 2, 30),
  (11, 'Coffee Beans 1kg',              6, 3,  4),
  (12, 'Paper Cups (pack of 100)',      2, 3,  5),
  (13, 'Electric Kettle',               4, 3,  2),
  (14, 'Dish Soap 500ml',              18, 3,  6),
  (15, 'All-Purpose Cleaner',          11, 4,  5),
  (16, 'Trash Bags 60L (roll)',        25, 4, 15),
  (17, 'Microfiber Cloths',             7, 4,  7),
  (18, 'Disinfectant Wipes',            1, 4,  6),
  (19, 'Cordless Drill',                3, 5,  1),
  (20, 'Screwdriver Set',              10, 5,  4),
  (21, 'Measuring Tape 5m',             6, 5,  6),
  (22, 'Safety Gloves (pair)',         40, 5, 20);

-- Because ids were inserted explicitly, move the sequences past them,
-- so the next auto-generated id is 6 for categories and 23 for items
SELECT setval(pg_get_serial_sequence('categories', 'id'), (SELECT MAX(id) FROM categories));
SELECT setval(pg_get_serial_sequence('items', 'id'), (SELECT MAX(id) FROM items));