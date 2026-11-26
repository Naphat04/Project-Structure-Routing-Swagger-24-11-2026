const products = [{
    id: 1,
    nameofProduct: "banana",
    price: 1000
}];

exports.fetcProducts = () => {
    return products;
};

exports.createProduct = (product) => {
    products.push(product);
    return product;
}