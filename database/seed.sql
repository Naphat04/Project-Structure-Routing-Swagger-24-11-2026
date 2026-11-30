// seed pproduct
INSERT INTO products (sku, name, category, status, price) VALUES
  ('FR-001', 'banana', 'fruit', 'active',   20),
  ('FR-002', 'apple',  'fruit', 'active',   15),
  ('DR-001', 'milk',   'drink', 'inactive', 25)
ON CONFLICT (sku) DO NOTHING;


INSERT INTO users (name, email) VALUES
  ('Naphat', 'naphat@gmail.com'),
  ('Aom',    'aom@gmail.com'),
  ('Ploy',   'ploy@gmail.com'),
  ('Mint',   'mint@gmail.com')
ON CONFLICT (email) DO NOTHING;