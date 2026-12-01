const AppError = require('../utils/AppError');

exports.validatePagination = (req, res, next) => {
    const { page = '1', limit = '10 '} = req.query;
    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    const errors = [];

    if(!Number.isSafeInteger(pageNumber) || pageNumber < 1)  {
        errors.push('page ต้องเป็นจำนวนเต็มตั้งแต่ 1');
    }

    if(!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > 100) {
        errors.push('limit ต้องเป็นจำนวนเต็ม 1-100');
    }

    if(errors.length > 0 ) {
        return next(new AppError(400, 'ข้อมูลไม่ถูกต้อง', errors));

        
    }
    res.locals.pagination = { page: pageNumber, limit: limitNumber };  
    next();
};