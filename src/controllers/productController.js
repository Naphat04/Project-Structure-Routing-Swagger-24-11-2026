const productService = require('../services/productService');
const AppError = require('../utils/AppError');

exports.getAllProduct = async (req, res) => {
    const result = await productService.fetcProducts({
        ...res.locals.pagination,
        ...res.locals.filter,
        ...res.locals.sort,
        search: res.locals.search,
    });
    res.status(200).json(result);
};

exports.createProduct = async (req, res) => {
    const newProduct = await productService.createProduct(req.body);
    res.status(201).json(newProduct);
};

exports.updateProducts = async (req, res) => {
    const id = Number(req.params.id);
    const product = await productService.updateProducts(id, req.body);

    if(!product) {
         throw new AppError(404, 'ไม่พบ product');
    }
    res.status(200).json(product);
};

exports.deleteProduct = async (req, res) => {
    const id = Number(req.params.id);
    const deleted = await productService.deleteProduct(id);

    if(!deleted) {
         throw new AppError(404, 'ไม่พบ product');
    }
    res.status(204).send();
};