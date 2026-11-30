const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { validateProduct } = require('../validators/productValidator');
const { validateId } = require('../validators/idValidator');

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
 *   post:
 *     tags: [products]
 *     summary: สร้าง product
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               sku:
 *                 type: string
 *                 example: FR-010
 *               name:
 *                 type: string
 *                 example: orange
 *               category:
 *                 type: string
 *                 example: fruit
 *               status:
 *                 type: string
 *                 example: active
 *               price:
 *                 type: number
 *                 example: 30
 *     responses:
 *       201:
 *         description: สร้างสำเร็จ
 *       400:
 *         description: ข้อมูลไม่ถูกต้อง
 *       409:
 *         description: sku ซ้ำ
 */
router.post('/products/create', validateProduct, productController.createProduct);

/**
 * @openapi
 * /api/products/{id}:
 *   put:
 *     tags: [products]
 *     summary: แก้ไข product
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               sku:
 *                 type: string
 *                 example: FR-001
 *               name:
 *                 type: string
 *                 example: banana
 *               category:
 *                 type: string
 *                 example: fruit
 *               status:
 *                 type: string
 *                 example: active
 *               price:
 *                 type: number
 *                 example: 100
 *     responses:
 *       200:
 *         description: แก้ไขสำเร็จ
 *       400:
 *         description: ข้อมูลไม่ถูกต้อง
 *       404:
 *         description: ไม่พบ product
 *       409:
 *         description: sku ซ้ำ
 * 
 */
router.put('/products/:id', validateId, validateProduct, productController.updateProducts);

/**
 * @openapi
 * /api/products/{id}:
 *   delete:
 *     tags: [products]
 *     summary: ลบ product
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 3
 *     responses:
 *       204:
 *         description: ลบสำเร็จ
 *       404:
 *         description: ไม่พบ product
 *       400:
 *         description: id ไม่ถูกต้อง 
 */
router.delete('/products/:id', validateId, productController.deleteProduct);


module.exports = router;