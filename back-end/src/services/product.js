import prisma from "../config/dbConnction.js"

export const checkIfExists = (name) => {
    return prisma.product.findFirst({
        where : {
            name: name
        }
    })
} 

export const createProduct = async(name, description, price, quantityInStock , image) => {
  const productData = await prisma.product.create({
      data: {
        name,
        description,
        price: parseFloat(price),
        productImage: toDataUri(image),
        quantityInStock: parseFloat(quantityInStock),
      },
    });

    return productData
}



export const updateProductDetail = async(id, name, description, price, quantityInStock ) => {
  const ProductData = await prisma.product.update({
            where:{
                id: Number(id)
            },
            data:{
                name,
                description,
                price: parseFloat(price),
                quantityInStock: parseFloat(quantityInStock)
            }
        })
    return ProductData
}


export const getProductByIdData = async (id) => {
    return await prisma.product.findFirst({
            where: {
                id: Number(id)
            },
        })
} 

export const deleteProductByIdData = async (id) => {
    return await prisma.product.delete({
                where: {
                    id: Number(id)
                },
            })
} 