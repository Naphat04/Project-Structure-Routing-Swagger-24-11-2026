const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { validateUser } = require('../validators/userValidator') ;
const { validateId } = require('../validators/idValidator');
const { validatePagination } = require('../validators/paginationValidator');

/**
 * @openapi
 * /api/users:
 *   get:
 *     tags: [Users]
 *     summary: ดึง user ทั้งหมด
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: สำเร็จ
 *       400:
 *         description: ข้อมูลไม่ถูกต้อง
 */
router.get('/users', validatePagination, userController.getAllUsers);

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
 *               name:
 *                 type: string
 *                 example: Somchai
 *               email:
 *                 type: string
 *                 example: somchai@example.com
 *     responses:
 *       201:
 *         description: สร้างสำเร็จ
 *       400:
 *         description: สร้างไม่สำเร็จ
 *       409:
 *         description: email ซ้ำ  
 */
router.post('/users',validateUser,  userController.createUser);

/**
 * @openapi
 * /api/users/{id}:
 *   put:
 *     tags: [Users]
 *     summary: แก้ไข user
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 9
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Lewi
 *               email:
 *                 type: string
 *                 example: lewi@gmail.com
 *     responses:
 *       200:
 *         description: แก้ไขสำเร็จ
 *       404:
 *         description: ไม่พบ user
 *       400: 
 *         description: ข้อมูลไม่ถูกต้อง
 *       409:
 *         description: email ซ้ำ
 *             
 */
router.put('/users/:id', validateId, validateUser, userController.updateUser);


/**
 * @openapi
 * /api/users/{id}:
 *   delete:
 *     tags: [Users]
 *     summary: ลบ user
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 11
 *     responses:
 *       204:
 *         description: ลบสำเร็จ
 *       404:
 *         description: ไม่พบ user
 *       400:
 *         description: id ไม่ถูกต้อง 
 */


router.delete('/users/:id', validateId, userController.deleteUser);
module.exports = router;