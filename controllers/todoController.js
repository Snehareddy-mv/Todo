const Todo=require("../models/todoModel")
const asyncHandler=require("../utils/asyncHandler");
const AppError=require("../utils/AppError");
const redisClient = require('../configs/redisClient');


const createTodo=asyncHandler(async(req,res)=>{
  
      
        const {title,description,priority}=req.body;

        if(!title){
            throw new AppError("Title is required",400)
        }


        const newtodo=await Todo.create({
            title,
            description,
            priority,
            user:req.userId
        })
        //clear cache after db success
        await redisClient.del(`todos:${req.userId}`)
       return res.status(201).json({success:true,todo:newtodo})        

})

const getTodos=asyncHandler(async(req,res)=>{

        const cacheKey=`todos:${req.userId}`;
        //search in redis
        const data=await redisClient.get(cacheKey);
        if(data){
            console.log("From Redis");
            return res.status(200).json({
                success:true,
                todos:JSON.parse(data)
            })
        }
        
        const todos=await Todo.find({user:req.userId});
        //save in redis
        await redisClient.setEx(cacheKey,60,JSON.stringify(todos))
        return res.status(200).json({success:true,todos})       
})

const getTodoById=asyncHandler(async(req,res)=>{
    
        const todo=await Todo.findOne({_id:req.params.id,user:req.userId})
        if(!todo){
            throw new AppError("Todo not found",404)
        }
        return res.status(200).json({success:true,todo})
        
    
})

const updateTodo=asyncHandler(async(req,res)=>{

    const {title,description,priority}=req.body;
    if(!title){
        throw new AppError("Title is required",400)
    }
    const todo=await Todo.findOneAndUpdate({_id:req.params.id,user:req.userId},{
        title,
        description,
        priority
    },{new:true})
    if(!todo){
        throw new AppError("Todo not found",404)
    }
    //clear cache after db success
    await redisClient.del(`todos:${req.userId}`)
    return res.status(200).json({message:"Updated Todo",todo})
    
   

})

const deleteTodo=asyncHandler(async(req,res)=>{

    const todo=await Todo.findOneAndDelete({_id:req.params.id,user:req.userId})
    if(!todo){
       
        throw new AppError("Todo not found",404)
    }
    //clear cache after db success
    await redisClient.del(`todos:${req.userId}`)
    return res.status(200).json({success:true,message:"Todo deleted"})
    
 
})

//profilepic

const uploadImage=asyncHandler(async(req,res)=>{
      if(!req.file){
            throw new AppError("Image is required",400)
        }
      const todoImage = await Todo.findOneAndUpdate(
            { _id: req.params.id, user: req.userId },
            { image: req.file.path },
            { new: true }
        )
         if(!todoImage){
            throw new AppError("Todo not found",404)
        }
        //clear cache
        await redisClient.del(`todos:${req.userId}`)
        return res.status(200).json({success:true,message:"Image uploaded",todo:todoImage})   
})

module.exports={createTodo,getTodos,getTodoById,updateTodo,deleteTodo,uploadImage}