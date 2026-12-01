const AppError = require('../utils/AppError');

const SORT_FIELDS = ['id', 'sku', 'name', 'price'];
const ORDERS = ['asc', 'desc'];

exports.validateSort = (req, res, next) => {
    const { sortBy = 'id', order = 'asc' } = req.query;
    const errors = [];

    if (!SORT_FIELDS.includes(sortBy)) {
        errors.push('sortBy ต้องเป็น id, sku, name หรือ price');
    }

    if (!ORDERS.includes(order)) {
        errors.push('order ต้องเป็น asc หรือ desc');
    }

    if (errors.length > 0) {
        return next(new AppError(400, 'ข้อมูลไม่ถูกต้อง', errors));
    }

    res.locals.sort = { sortBy, order };
    next();

};