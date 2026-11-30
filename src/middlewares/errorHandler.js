const AppError = require('../utils/AppError');

module.exports = (err, req, res, next) => {
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({ message: err.message, errors: err.errors});
    }

    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ message: 'รูปแบบ JSON ไม่ถูกต้อง', errors: []});
    }

    console.error(err);
    res.status(500).json({ message: 'เกิดข้อผิดพลาดในระบบ', errors: []});
};