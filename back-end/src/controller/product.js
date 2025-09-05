
import prisma from "../config/dbConnction.js";
import { message } from "../lib/response.js";
import { toDataUri } from "../lib/upload.js";
import { productSchema, updateProductSchema, UpdateStockSchema } from "../lib/validation.js";
import { checkIfExists,  updateStock } from "../services/product.js";

export const addProduct = async (req, res) => {
  try {

    const { error } = productSchema.validate(req.body);
    if (error) throw new Error(message.ERROR.PRODUCT.INVALIDE_INPUT);

    const { name, description, price, quantityInStock } = req.body;

    const isExists = await checkIfExists(name);
    if (isExists) throw new Error(message.ERROR.PRODUCT.EXISTS);

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price: parseFloat(price),
        productImage: toDataUri(req.file?.path),
        quantityInStock: parseFloat(quantityInStock),
      },
    });


    return res.status(201).json({
      success: true,
      product,
      message: message.PRODUCT.CREATED,
    });
  } catch (error) {
    return res.status(500).json({
      message: message.ERROR.SERVER,
      error: error.message,
    });
  }
};

export const getAllProduct = async (req, res) => {
  try {
    const { page = 1, limit = 10, sortBy = "createdAt", sortOrder = "desc", search = "" } = req.query;

    const skip = (Number(page) - 1) * Number(limit);
    const take = Number(limit);

    const whereCondition = search
      ? {
          OR: [
            {
              name: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              description: {
                contains: search,
                mode: "insensitive",
              },
            },
          ],
        }
      : {};

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where: whereCondition,
        orderBy: { [sortBy]: sortOrder },
        skip,
        take,   
      }),
      prisma.product.count({ where: whereCondition }),
    ]);

    if (!products) throw new Error(message.ERROR.PRODUCT.NOT_FOUND);

    return res.status(200).json({
      success: true,
      data: products,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        totalPages: Math.ceil(total / Number(limit))
      },
      message: message.PRODUCT.FETCHED,
    });

  } catch (error) {
    return res.status(500).json({
      message: message.ERROR.SERVER,
      error: error.message,
    });
  }
};

export const updateProduct = async (req, res) => {
    try {
        const { error } = updateProductSchema.validate(req.body);
        if (error) throw new Error(message.ERROR.PRODUCT.INVALIDE_INPUT);

        const {name , description, price } = req.body
        const { id } =req.params

        const updateProductData = await prisma.product.update({
            where:{
                id: Number(id)
            },
            data:{
                name,
                description,
                price: parseFloat(price)
            }
        })

        if(! updateProductData ) throw new error(message.ERROR.PRODUCT.INVALIDE_INPUT)

        console.log( updateProductData)

        return res.status(201).json({
        success: true,
        message: message.PRODUCT.UPDATED,
        });

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message: message.ERROR.SERVER,
            error: error.message
        })
    }
}

export const getProductById = async (req, res) => {
    try {
        const { id } = req.params

        const product = await prisma.product.findFirst({
            where: {
                id: Number(id)
            },
        })

        if(!product) throw new Error(message.ERROR.PRODUCT.NOT_FOUND)

        return res.status(200).json({
            success: true,
            product,
            message: message.PRODUCT.FETCHED
        })

    } catch (error) {
        return res.status(500).json({
            message: message.ERROR.SERVER, 
            error: error.message
        })
    }
}


export const deleteProductById = async (req, res) => {
    try {
        const { id } = req.params

        const product = await prisma.product.delete({
            where: {
                id: Number(id)
            },
        })

        if(!product) throw new Error(message.ERROR.PRODUCT.NOT_FOUND)

        return res.status(200).json({
            success: true,
            message: message.PRODUCT.DELETED
        })

    } catch (error) {
        return res.status(500).json({
            message: message.ERROR.SERVER, 
            error: error.message
        })
    }
}

export const updateStockQuantity = async (req, res) => {
     try {
        const { error } = UpdateStockSchema.validate(req.body);
        if (error) throw new Error(message.ERROR.PRODUCT.INVALIDE_INPUT);

        const { quantityInStock, type } = req.body
        const { productId } = req.params

        const updateProductStockData = await updateStock(quantityInStock, type ,productId)

        if(! updateProductStockData ) throw new error(message.ERROR.PRODUCT.INVALIDE_INPUT)

        return res.status(201).json({
        success: true,
        message: message.PRODUCT.UPDATED,
        });

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message: message.ERROR.SERVER,
            error: error.message
        })
    }
}