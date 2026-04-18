const jwt=require("jsonwebtoken");

const authMiddleware=(req,res,next)=>{
    const userToken=req.headers.authorization;
    if(!userToken){
        return res.status(400).json({message:"Unauthorized,Token not found"})
    }
    const token=userToken.split(" ")[1];
    try {
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        req.userId=decoded.id;
        next();
        
    } catch (error) {
        console.log("Error in auth middleware",error.message);
        return res.status(401).json({message:"Invalid or expired token"})
    }

}
module.exports=authMiddleware;