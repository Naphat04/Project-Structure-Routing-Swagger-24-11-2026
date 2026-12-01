const AppError = require('../utils/AppError');

exports.validateCart = (req, res, next) => {
    const items = req.body?.items;

    if (!Array.isArray(items) || items.length === 0 || items.length > 100) {
        return next(new AppError(400, 'ข้อมูลไม่ถูกต้อง', ['items ต้องเป็น array 1-100 รายการ']));
    }

    const errors = [];

    items.forEach((item, index) => {
        if (!Number.isInteger(item?.productId) || item.productId < 1 || item.productId > 2147483647) {
            errors.push(`items[${index}].productId ต้องเป็นจำนวนเต็มบวก`);
        }
        if (!Number.isInteger(item?.quantity) || item.quantity < 1 || item.quantity > 999) {
            errors.push(`items[${index}].quantity ต้องเป็นจำนวนเต็ม 1-999`);
        }
    });

    if (errors.length === 0 && new Set(items.map((item) => item.productId)).size !== items.length) {
        errors.push('productId ห้ามซ้ำ');
    }

    if (errors.length > 0) {
        return next(new AppError(400, 'ข้อมูลไม่ถูกต้อง', errors));
    }

    res.locals.items = items.map(({ productId, quantity }) => ({ productId, quantity }));
    next();
};