const AppError = require('../utils/AppError');

exports.validateSearch = (req, res, next) => {
    const { search = ''} = req.query;

    if (typeof search !== 'string' || search.trim().length > 100 ) {
        return next(new AppError(400, 'ข้อมูลไม่ถูกต้อง', ['search ต้องเป็นข้อความไม่เกิน 100 ตัวอักษร']));
    }

    res.locals.search = search.trim();
    next();
};
