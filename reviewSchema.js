const joi=require("joi");
const reviewSchema=joi.object({
    review:joi.object({
        rating:joi.number().min(1).max(5).required(),
        comment:joi.string().required(),
    }).required()
})

module.exports=reviewSchema;