const AppError = require('../utils/AppError');

const STATUSES = ['active', 'inactive'];

exports.validateFilter = (req, res, next) => {
    const { category = '', status = '' } = req.query;
    const errors = [];

    if (typeof category !== 'string' || category.trim().length > 50 ) {
        errors.push('category ต้องเป็นข้อความไม่เกิน 50 ตัวอักษร');
    }
    
    if (status !== '' && !STATUSES.includes(status)) {
        errors.push('status ต้องเป็น active หรือ inactive');
    }

    if (errors.length > 0) {
        return next(new AppError(400, 'ข้อมูลไม่ถูกต้อง', errors));
    }

    res.locals.filter = { category: category.trim(), status };
    next();

};