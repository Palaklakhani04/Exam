import Joi from "joi"

export const productSchema = Joi.object({
   name: Joi.string().required(),
   description: Joi.string().required(),
   quantityInStock: Joi.number().positive().integer().required(),
   price: Joi.number().positive().precision(2).required(),
})


export const updateProductSchema = Joi.object({
   name: Joi.string(),
   description: Joi.string(),
   price: Joi.number().positive().precision(2),
   quantityInStock: Joi.number().positive().integer()
})


export const saleSchema = Joi.object({
   name: Joi.string().required(),
   address: Joi.string().required(),
   phone:Joi.string().min(1).required(),
   items:Joi.array().required()
})