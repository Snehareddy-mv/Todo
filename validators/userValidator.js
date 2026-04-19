const joi = require("joi");

const refreshTokenSchema = joi.object({
    refreshToken: joi.string().required().messages({
        "string.empty": "Refresh token is required",
        "any.required": "Refresh token is required"
    })
});

module.exports = { refreshTokenSchema };
