const User=require("../models/userModel");
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
const asyncHandler=require('../utils/asyncHandler')
const AppError=require('../utils/AppError')


const registerUser=asyncHandler(async(req,res)=>{
   
        const {name,email,password}=req.body;
       
         if(!name || !email || !password){
            
            throw new AppError("All Fields are required",400)
         }

         const user=await User.findOne({email});
         if(user){
            throw new AppError("User with same email already exists",400)
         }
         const hashedPassword=await bcrypt.hash(password,10)
         const newuser=await new User({
            name,email,password:hashedPassword
         })
         await newuser.save();
         return res.status(201).json({success:true,message:"User registered successfully"})
})

const loginUser=asyncHandler(async(req,res)=>{


    const {email,password}=req.body;
    if(!email || !password){
        
        throw new AppError("All Fields are required",400)
    }
    const user=await User.findOne({email});
    if(!user){
        throw new AppError("Invalid email or password",400)     
    }
    const isPasswordValid=await bcrypt.compare(password,user.password);
    if(!isPasswordValid){
        throw new AppError("Invalid email or password",400)
    }

    const accessToken=jwt.sign({id:user._id,email:user.email},process.env.JWT_SECRET,{expiresIn:"15m"});
    const refreshToken=jwt.sign({id:user._id,email:user.email},process.env.JWT_SECRET,{expiresIn:"7d"});

    user.refreshToken=refreshToken;
    await user.save();
    return res.status(200).json({success:true,message:"Login successfull",accessToken,refreshToken,user:{id:user._id,name:user.name,email:user.email}})
    
   
})

module.exports={registerUser,loginUser}