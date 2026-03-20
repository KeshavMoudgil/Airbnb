const joi = require("joi");

const listSchema = joi.object({
        title : joi.string().required(),
        description :joi.string().required(),
        location : joi.string().required(), 
        country : joi.string().required(),
        price : joi.number().required().min(0),
        image : joi.string().allow("",null),
    
}).required();

module.exports = listSchema;

module.exports.reviewSchema = joi.object({
    review: joi.object({
        rating:joi.number().required(),
        comment : joi.string().required()
    }).required()
})