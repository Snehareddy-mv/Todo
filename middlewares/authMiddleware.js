const jwt=require("jsonwebtoken");

const authMiddleware=(req,res,next)=>{
    const userToken=req.headers.authorization;
    if(!userToken){
        return res.status(400).json({message:"Unauthorized,Token not found"})
    }
    const token=userToken.split(" ")[1];
    
    if(!token){
        console.log("Token extraction failed. Header:", userToken);
        return res.status(400).json({message:"Token format invalid"})
    }
    
    try {
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        req.userId=decoded.id;
        next();
        
    } catch (error) {
        console.log("Error in auth middleware:",error.message);
        console.log("Token received:",token.substring(0,20)+"...");
        return res.status(401).json({message:"Invalid or expired token",error:error.message})
    }

}
module.exports=authMiddleware;