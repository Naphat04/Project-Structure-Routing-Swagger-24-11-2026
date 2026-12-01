const productRepository = require('../repositories/productRepository');
const AppError = require('../utils/AppError');

exports.calculateTotal = async (items) => {
    const products = await productRepository.findByIds(items.map((item) => item.productId));
    const productMap = new Map(products.map((product) => [product.id, product]));

    const missing = items.filter((item) => !productMap.has(item.productId));
    if (missing.length > 0) {
        throw new AppError(404, 'ไม่พบสินค้า', missing.map((item) => `ไม่พบสินค้า id ${item.productId}`));
    }

    const inactive = products.filter((product) => product.status !== 'active');
    if (inactive.length > 0) {
        throw new AppError(400, 'ข้อมูลไม่ถูกต้อง', inactive.map((product) => `สินค้า ${product.sku} ปิดการขาย`));
    }

    let totalSatang = 0;

    const lines = items.map(({ productId, quantity }) => {
        const product = productMap.get(productId);
        const priceSatang = Math.round(Number(product.price) * 100);
        const subtotalSatang = priceSatang * quantity;
        totalSatang += subtotalSatang;

        return {
            productId,
            sku: product.sku,
            name: product.name,
            price: priceSatang / 100,
            quantity,
            subtotal: subtotalSatang / 100,
        };
    });

    return { items: lines, total: totalSatang / 100 };
};