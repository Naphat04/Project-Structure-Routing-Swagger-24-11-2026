const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

/** 
 *  @openapi
 *  /api/products:
 *      get:
 *        tags: [products]
 *        summary: ดึง product ทั้งหมด
 *        responses: 
 *           200:
 *               description: สำเร็จ
 */
router.get('/products', productController.getAllProduct);

/**
 * @openapi
 * /api/products/create:
 *  post:
 *      tags: [Products]
 *      summary: สร้าง product
 *      requestBody:
 *          required: true
 *          content:
 *             application/json:
 *                schema:
 *                 type: object
 *                 properties:
 *                  id:
 *                    type: integer
 *                    example: 2
 *                  nameofProduct:
 *                    type: string
 *                    example: i'm gonna die
 *                  price:
 *                    type: integer
 *                    example: 9999
 *          responses:
 *              201:
 *                 description: สร้างสสำเร็จ
 */
router.post('/products/create', productController.createProduct);

module.exports = router;