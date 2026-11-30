const AppError = require('../utils/AppError');

const isText = (value, max) =>
    typeof value === 'string' && value.trim() !== '' && value.length <= max;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

exports.validateUser = (req, res, next) => {
    const { name, email} = req.body ?? {};
    const errors = [];

    if(!isText(name, 100)) errors.push('name ต้องเป็นข้อความ 1-100 ตัวอักษร');
    if(!isText(email, 255) || !EMAIL_PATTERN.test(email)) {
        errors.push('email ต้องเป็นรูปแบบอีเมลที่ถูกต้อง');
    }

    if (errors.length > 0) {
        return next(new AppError(400, 'ข้อมูลไม่ถูกต้อง', errors));
    }

    req.body = {name: name.trim(), email: email.toLowerCase()};
    next();
};