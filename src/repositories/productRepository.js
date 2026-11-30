const db = require('../config/db');

exports.findAll = async () => {
    const result = await db.query('SELECT id, sku, name, category, status, price FROM products ORDER BY id ');
    return result.rows;
};

exports.create = async({sku, name, category, status, price}) => {
    const result = await db.query(
        'INSERT INTO products (sku, name, category, status,price) VALUES ($1, $2, $3, $4, $5) RETURNING id, sku, name, category, status, price',
        [sku, name, category, status, price]
    );
    return result.rows[0];
};

exports.update = async (id, {sku, name, category, status, price}) => {
    const result = await db.query(
        'UPDATE products SET sku = $1, name = $2, category = $3, status = $4, price = $5 WHERE id = $6 RETURNING id, sku, name, category, status, price',
        [sku, name, category, status, price, id]
    );
return result.rows[0];
};

exports.remove = async (id) => {
    const result = await db.query('DELETE FROM products WHERE id = $1', [id]);
    return result.rowCount > 0;
};

exports.findBySku = async (sku) => {
    const result = await db.query('SELECT id FROM products WHERE sku = $1', [sku]);
    return result.rows[0];
};