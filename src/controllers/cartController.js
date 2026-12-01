const cartService = require('../services/cartService');

exports.getCartTotal = async (req, res) => {
    const result = await cartService.calculateTotal(res.locals.items);
    res.status(200).json(result);
};