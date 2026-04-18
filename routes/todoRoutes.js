const express=require("express");
const todoController=require("../controllers/todoController");
const authMiddleware=require("../middlewares/authMiddleware")
const {uploads} = require("../configs/Cloudinary");

const router=express.Router();

router.post("/create",authMiddleware,todoController.createTodo);
router.get("/get",authMiddleware,todoController.getTodos);
router.get("/get/:id",authMiddleware,todoController.getTodoById);
router.put("/update/:id",authMiddleware,todoController.updateTodo);
router.delete("/delete/:id",authMiddleware,todoController.deleteTodo);
router.post("/upload-image/:id",authMiddleware,uploads.single("image"),todoController.uploadImage);

module.exports=router;