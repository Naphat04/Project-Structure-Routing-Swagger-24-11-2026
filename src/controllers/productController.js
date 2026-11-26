const productService = require('../services/productService');

exports.getAllProduct = (req, res) => {
    const product = productService.fetcProducts();
    res.status(200).json(product);
};

exports.createProduct = (req, res) => {
    const newProduct = productService.createProduct(req.body);
    res.status(200).json(newProduct);
};