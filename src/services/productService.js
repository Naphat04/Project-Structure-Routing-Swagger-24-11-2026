const productRepository = require('../repositories/productRepository');

exports.fetcProducts = () => {
    return productRepository.findAll();
};

exports.createProduct = (product) => {
    return productRepository.create(product);
};

exports.updateProducts = (id, product) => {
    return productRepository.update(id, product);
};

exports.deleteProduct = (id) => {
    return productRepository.remove(id);
}