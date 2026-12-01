-- seed products (ข้ามรายการที่มี sku อยู่แล้ว)
INSERT INTO products (sku, name, category, status, price)
SELECT * FROM (VALUES
  -- fruit
  ('FR-001', 'banana',        'fruit',     'active',    20),
  ('FR-002', 'apple',         'fruit',     'active',    15),
  ('FR-003', 'mango',         'fruit',     'active',    35),
  ('FR-004', 'orange',        'fruit',     'active',    18),
  ('FR-005', 'watermelon',    'fruit',     'active',    60),
  ('FR-006', 'pineapple',     'fruit',     'inactive',  45),
  ('FR-007', 'durian',        'fruit',     'active',   250),
  ('FR-008', 'grape',         'fruit',     'active',    90),
  -- drink
  ('DR-001', 'milk',          'drink',     'inactive',  25),
  ('DR-006', 'orange juice',  'drink',     'active',    40),
  ('DR-007', 'green tea',     'drink',     'active',    30),
  ('DR-008', 'black coffee',  'drink',     'active',    55),
  ('DR-009', 'cola',          'drink',     'active',    17),
  ('DR-010', 'drinking water','drink',     'active',    10),
  ('DR-011', 'soy milk',      'drink',     'inactive',  14),
  -- snack
  ('SN-001', 'potato chips',  'snack',     'active',    30),
  ('SN-002', 'chocolate bar', 'snack',     'active',    35),
  ('SN-003', 'cookie',        'snack',     'active',    25),
  ('SN-004', 'seaweed',       'snack',     'inactive',  20),
  ('SN-005', 'peanut',        'snack',     'active',    22),
  -- vegetable
  ('VG-001', 'carrot',        'vegetable', 'active',    28),
  ('VG-002', 'cabbage',       'vegetable', 'active',    32),
  ('VG-003', 'tomato',        'vegetable', 'active',    40),
  ('VG-004', 'cucumber',      'vegetable', 'inactive',  18),
  ('VG-005', 'broccoli',      'vegetable', 'active',    65)
) AS s (sku, name, category, status, price)
WHERE NOT EXISTS (SELECT 1 FROM products p WHERE p.sku = s.sku);

-- seed users (ข้ามรายการที่มี email อยู่แล้ว)
INSERT INTO users (name, email)
SELECT * FROM (VALUES
  ('Naphat', 'naphat@gmail.com'),
  ('Aom',    'aom@gmail.com'),
  ('Ploy',   'ploy@gmail.com'),
  ('Mint',   'mint@gmail.com'),
  ('Beam',   'beam@example.com'),
  ('Fah',    'fah@example.com'),
  ('Ton',    'ton@example.com'),
  ('Nun',    'nun@example.com'),
  ('Golf',   'golf@example.com'),
  ('Praew',  'praew@example.com'),
  ('Boss',   'boss@example.com'),
  ('Mild',   'mild@example.com')
) AS s (name, email)
WHERE NOT EXISTS (SELECT 1 FROM users u WHERE LOWER(u.email) = s.email);
