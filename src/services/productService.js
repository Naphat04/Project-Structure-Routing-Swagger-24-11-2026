const productRepository = require('../repositories/productRepository');
const AppError = require('../utils/AppError');

exports.fetcProducts = async ({ page, limit, ...filters }) => {
    const offset = (page - 1) * limit;
    const data = await productRepository.findAll(limit, offset, filters);
    const total = await productRepository.count(filters);

    return {
        data,
        pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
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

