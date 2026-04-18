const rateLimiter=require("express-rate-limit");

const registerLimiter=rateLimiter({
    windowMs:15*60*1000,
    max:5,
    message:"Too many registration requests"
})

const loginLimiter=rateLimiter({
    windowMs:1*60*1000,
    max:3,
    message:"Too many login attempts..try after a minute"
})

module.exports={registerLimiter,loginLimiter}