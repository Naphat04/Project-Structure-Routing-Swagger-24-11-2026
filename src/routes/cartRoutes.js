const express = require('express');
const router = express.Router();
const { validateCart } = require('../validators/cartValidator');
const cartController = require('../controllers/cartController');

/**
 * @openapi
 * /api/cart/total:
 *   post:
 *     tags: [Cart]
 *     summary: คำนวณยอดตะกร้า
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     productId:
 *                       type: integer
 *                     quantity:
 *                       type: integer
 *           example:
 *             items:
 *               - productId: 1
 *                 quantity: 2
 *               - productId: 3
 *                 quantity: 1
 *     responses:
 *       200:
 *         description: สำเร็จ
 *       400:
 *         description: ข้อมูลไม่ถูกต้อง
 *       404:
 *         description: ไม่พบสินค้า
 */
router.post('/cart/total', validateCart, cartController.getCartTotal);

module.exports = router;