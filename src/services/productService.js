const productRepository = require('../repositories/productRepository');
const AppError = require('../utils/AppError');

exports.fetcProducts = () => {
    return productRepository.findAll();
};

exports.createProduct = async (product) => {
    const existing = await productRepository.findBySku(product.sku);

    if (existing) {
        throw new AppError(409, 'ข้อมูลซ้ำ', ['sku นี้มีอยู่แล้ว']);
    }
    return productRepository.create(product);
};

exports.updateProducts = async (id, product) => {
    const existing = await productRepository.findBySku(product.sku);

    if(existing && existing.id !== id) {
        throw new AppError(409, 'ข้อมูลซ้ำ', ['sku นี้มีอยู่แล้ว']);
    }
    return productRepository.update(id, product);
};

exports.deleteProduct = (id) => {
    return productRepository.remove(id);
}

