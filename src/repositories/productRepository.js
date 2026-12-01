const db = require('../config/db');

const FILTER_WHERE = `
    WHERE (name ILIKE $1 OR sku ILIKE $1)
    AND ($2::text = '' OR LOWER(category) = LOWER($2))
    AND ($3::text = '' OR status = $3) 
`;

const SORT_COLUMNS = { id: 'id', sku: 'sku', name: 'name', price: 'price' };

const filterValues = ({ search, category, status }) => [`%${search.replace(/[\\%_]/g, '\\$&')}%`, category, status];


exports.findAll = async (limit, offset, filters) => {
    const column = SORT_COLUMNS[filters.sortBy] || 'id';
    const direction = filters.order === 'desc' ? 'DESC' : 'ASC';

    const result = await db.query
    (`SELECT id, sku, name, category, status, price FROM products ${FILTER_WHERE} ORDER BY ${column} ${direction}, id LIMIT $4 OFFSET $5`, 
        [...filterValues(filters), limit, offset]
    );
    return result.rows;
};

exports.count = async (filters) => {
    const result = await db.query(
        `SELECT COUNT(*)::int AS total FROM products ${FILTER_WHERE}`,
        filterValues(filters)
    );
    return result.rows[0].total;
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

exports.findByIds = async (ids) => {
    const result = await db.query(
        'SELECT id, sku, name, price, status FROM products WHERE id = ANY($1::int[])',
        [ids]
    );
    return result.rows;
};