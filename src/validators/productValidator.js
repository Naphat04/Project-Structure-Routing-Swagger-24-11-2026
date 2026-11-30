const AppError = require('../utils/AppError');

const isText = (value, max) => 
    typeof value == 'string' && value.trim() !== '' && value.length <= max;

exports.validateProduct = (req, res, next) => {
    const {sku, name, category, status = 'active', price } = req.body ?? {};
    const errors = [];

    if(!isText(sku, 30)) errors.push('sku ต้องเป็นข้อความยาว 1-30 ตัวอักษร');
    if(!isText(name, 100)) errors.push('name ต้องเป็นข้อความยาว 1-100 ตัวอักษร');
    if(!isText(category, 50)) errors.push('category ต้องเป็นข้อความ 1-50 ตัวอักษร');
    if(!['active', 'inactive'].includes(status)) errors.push('status ต้องเป็น active หรือ inactive');
    if(typeof price !== 'number' || price < 0 || price > 99999999.99) {
        errors.push('price ต้องเป็นตัวเลข 0 ถึง 99999999.99');
    }

    if (errors.length > 0) {
        return next(new AppError(400, 'ข้อมูลไม่ถูกต้อง', errors));
    }

    req.body = {sku, name, category, status, price};
    next();
} ;