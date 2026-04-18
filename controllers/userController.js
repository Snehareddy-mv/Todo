const jwt=require("jsonwebtoken");
const User = require("../models/userModel");
const asyncHandler=require("../utils/asyncHandler");
const AppError = require("../utils/AppError");

const refreshAccessToken=asyncHandler(async(req,res)=>{
   
    const {refreshToken}=req.body;
    if(!refreshToken){
       throw new AppError("Refresh Token is required",400)
    }
    const decoded=jwt.verify(refreshToken,process.env.JWT_SECRET);

    const user=await User.findById(decoded.id);
    console.log(user);

    if(!user){
        throw new AppError("Invalid refresh token",401)
    }

    const newAccessToken=jwt.sign({id:user._id,email:user.email},process.env.JWT_SECRET,{expiresIn:"15m"})
    return res.status(200).json({success:true,message:"Access token refreshed successfully",accessToken:newAccessToken})
})
const logout=asyncHandler(async(req,res)=>{
  
       const user=await User.findByIdAndUpdate(req.userId,{refreshToken:null})
       if(!user){
        throw new AppError("User not found",400)
       }
       await user.save();
       return res.status(200).json({success:true,message:"Logged out successfully"})
})

module.exports={refreshAccessToken,logout}