const express=require("express");
const todoController=require("../controllers/todoController");
const authMiddleware=require("../middlewares/authMiddleware")
const {uploads} = require("../configs/Cloudinary");
const validate = require("../middlewares/validate");
const { createTodoSchema, updateTodoSchema, todoIdSchema } = require("../validators/todoValidator");

const router=express.Router();

/**
 * @swagger
 * tags:
 *   name: Todos
 *   description: Todo management endpoints
 */

/**
 * @swagger
 * /api/todo/create:
 *   post:
 *     summary: Create a new todo
 *     tags: [Todos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *                 example: Buy groceries
 *               description:
 *                 type: string
 *                 example: Milk, eggs, bread
 *               priority:
 *                 type: string
 *                 enum: [low, medium, high]
 *                 example: high
 *     responses:
 *       201:
 *         description: Todo created successfully
 *       400:
 *         description: Title is required
 *       401:
 *         description: Unauthorized
 */
router.post("/create",authMiddleware,validate(createTodoSchema),todoController.createTodo);

/**
 * @swagger
 * /api/todo/get:
 *   get:
 *     summary: Get all todos for logged-in user
 *     tags: [Todos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of todos
 *       401:
 *         description: Unauthorized
 */
router.get("/get",authMiddleware,todoController.getTodos);

/**
 * @swagger
 * /api/todo/get/{id}:
 *   get:
 *     summary: Get a specific todo by ID
 *     tags: [Todos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Todo ID
 *     responses:
 *       200:
 *         description: Todo details
 *       404:
 *         description: Todo not found
 *       401:
 *         description: Unauthorized
 */
router.get("/get/:id",authMiddleware,todoController.getTodoById);

/**
 * @swagger
 * /api/todo/update/{id}:
 *   put:
 *     summary: Update a todo
 *     tags: [Todos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Todo ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               priority:
 *                 type: string
 *                 enum: [low, medium, high]
 *     responses:
 *       200:
 *         description: Todo updated successfully
 *       400:
 *         description: Title is required
 *       404:
 *         description: Todo not found
 *       401:
 *         description: Unauthorized
 */
router.put("/update/:id",authMiddleware,validate(updateTodoSchema),todoController.updateTodo);

/**
 * @swagger
 * /api/todo/delete/{id}:
 *   delete:
 *     summary: Delete a todo
 *     tags: [Todos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Todo ID
 *     responses:
 *       200:
 *         description: Todo deleted successfully
 *       404:
 *         description: Todo not found
 *       401:
 *         description: Unauthorized
 */
router.delete("/delete/:id",authMiddleware,todoController.deleteTodo);

/**
 * @swagger
 * /api/todo/upload-image/{id}:
 *   post:
 *     summary: Upload image to a todo
 *     tags: [Todos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Todo ID
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - image
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Image uploaded successfully
 *       400:
 *         description: Image is required
 *       404:
 *         description: Todo not found
 *       401:
 *         description: Unauthorized
 */
router.post("/upload-image/:id",authMiddleware,uploads.single("image"),todoController.uploadImage);

module.exports=router;