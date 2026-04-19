const joi=require("joi");


const registerSchema=joi.object({
    name:joi.string().min(4).required().messages({
        "string.empty":"Name is required",
        "string.min":"Name should be atleast four characters"
    }),
    email:joi.string().email().required().messages({
        "string.empty":"Email is required",
        "string.email":"Email is invalid..please enter valid Email Address"
    }),
    password:joi.string().min(6).pattern(/^(?=.*[a-z])(?=.*(A-Z))(?=.*\d)/).required().messages({
        "string.empty":"Password is required",
        "string.min":"Password should be atleast six characters",
        "string.pattern.base":"Password must contain at least one uppercase letter, one lowercase letter, and one number"
    })
})


const loginSchema=joi.object({
    email:joi.string().email().required().messages({
        "string.empty":"Email is required",
        "string.email":"Invalid Email..pLease enter valid email address"
    }),
    password:joi.string().required().min(6).pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/).messages({
        "string.empty":"Password is required",
        "string.min":"Password should be atleast six characters",
        "string.pattern.base":"Password must contain at least one uppercase letter, one lowercase letter, and one number"
    })
})

module.exports={registerSchema, loginSchema}