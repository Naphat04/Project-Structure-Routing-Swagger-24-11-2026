const db = require('../config/db');

exports.findAll = async () => {
    const result = await db.query('SELECT id, name, email FROM users ORDER BY id');
    return result.rows;
};

exports.create = async ({ name, email}) => {
    const result = await db.query(
        'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING id, name, email',
        [name, email] 
    );
    return result.rows[0];
};

exports.update = async (id, {name, email}) => {
const result = await db.query(
    'UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING id, name, email',
    [name, email, id]
);
return result.rows[0];
};

exports.remove = async (id) => {
    const result = await db.query('DELETE FROM users WHERE id = $1', [id]);
    return result.rowCount > 0;
};

exports.findByEmail = async (email) => {
    const result = await db.query('SELECT id FROM users WHERE LOWER(email) = LOWER($1) ', [email]);
    return result.rows[0];
}