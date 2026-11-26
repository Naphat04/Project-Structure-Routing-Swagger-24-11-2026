const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

/**
 * @openapi
 * /api/users:
 *   get:
 *     tags: [Users]
 *     summary: ดึง user ทั้งหมด
 *     responses:
 *       200:
 *         description: สำเร็จ
 */
router.get('/users', userController.getAllUsers);

/**
 * @openapi
 * /api/users:
 *   post:
 *     tags: [Users]
 *     summary: สร้าง user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id:
 *                 type: integer
 *                 example: 11
 *               name:
 *                 type: string
 *                 example: Somchai
 *               email:
 *                 type: string
 *                 example: somchai@example.com
 *     responses:
 *       201:
 *         description: สร้างสำเร็จ
 */
router.post('/users', userController.createUser);

module.exports = router;