import Joi from "joi"

export const productSchema = Joi.object({
   name: Joi.string().required(),
   description: Joi.string().required(),
   quantityInStock: Joi.number().positive().integer().required(),
   price: Joi.number().positive().precision(2).required(),
})


export const updateProductSchema = Joi.object({
   name: Joi.string().required(),
   description: Joi.string().required(),
   price: Joi.number().positive().precision(2).required(),
})

export const UpdateStockSchema = Joi.object({
   quantityInStock: Joi.number().positive().integer().required(),
   type: Joi.string().valid("Increase", "Decrease").required(),
})


export const saleSchema = Joi.object({
   name: Joi.string().required(),
   address: Joi.string().required(),
   phone:Joi.string().min(1).max(1).required(),
})