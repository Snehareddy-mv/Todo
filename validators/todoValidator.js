const joi = require("joi");
 
const createTodoSchema = joi.object({
    title: joi.string().min(3).max(100).required().messages({
        "string.empty": "Title is required",
        "string.min": "Title should be at least 3 characters",
        "string.max": "Title should not exceed 100 characters"
    }),
    description: joi.string().max(500).optional().allow("").messages({
        "string.max": "Description should not exceed 500 characters"
    }),
    priority: joi.string().valid("low", "medium", "high").optional().messages({
        "any.only": "Priority must be either low, medium, or high"
    })
});
 
const updateTodoSchema = joi.object({
    title: joi.string().min(3).max(100).required().messages({
        "string.empty": "Title is required",
        "string.min": "Title should be at least 3 characters",
        "string.max": "Title should not exceed 100 characters"
    }),
    description: joi.string().max(500).optional().allow("").messages({
        "string.max": "Description should not exceed 500 characters"
    }),
    priority: joi.string().valid("low", "medium", "high").optional().messages({
        "any.only": "Priority must be either low, medium, or high"
    }),
    completed: joi.boolean().optional()
});
 

 
module.exports = { createTodoSchema, updateTodoSchema, todoIdSchema };