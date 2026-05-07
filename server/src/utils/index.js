const joi = require("joi");
const jwt = require("jsonwebtoken");
const { JWT_SECRET } = getConfig();
const validateSchema = (keys, body) => {
    let schema = {};

    for(let key of keys) {
        schema[key] = joi.string().required().messages({
            "string.base": `${key} should be a string`,
            "string.empty": `${key} should not be empty`,
            "any.required": `${key} should be required`
        });
    };

    let validate = joi.object(schema).prefs({
        errors: { label: "key" }
    }).validate(body, { abortEarly: true });
    if(validate.error) return { error: true, message: validate.error.details[0].message };
    return { error: false }
};

const createJWT = async (data) => {
    return await jwt.sign(data, JWT_SECRET, { expiresIn: '7d' });
};

const verifyJWT = async (token) => {
    return await jwt.verify(token, JWT_SECRET);
};

module.exports = {
    validateSchema,
    createJWT,
    verifyJWT
};

