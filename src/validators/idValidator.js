const AppError = require('../utils/AppError');

exports.validateId = (req, res, next) => {
    const id = Number(req.params.id);

    if(!Number.isInteger(id) || id < 1 || id > 2147483647) {
        return next(new AppError(400, 'ข้อมูลไม่ถูกต้อง', ['id ต้องเป็นจำนวนเต็มบวก']));
    }
    next();
};