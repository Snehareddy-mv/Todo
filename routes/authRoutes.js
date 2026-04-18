const express=require("express");
const router=express.Router();
const {registerUser,loginUser}=require("../controllers/authController");
const {registerLimiter,loginLimiter}=require("../middlewares/rateLimiter");
const {refreshAccessToken,logout}=require("../controllers/userController");
const authMiddleware = require("../middlewares/authMiddleware");

router.post("/register",registerLimiter,registerUser);
router.post("/login",loginLimiter,loginUser);
router.post("/refresh-token",refreshAccessToken);
router.post("/logout",authMiddleware,logout)

module.exports=router;