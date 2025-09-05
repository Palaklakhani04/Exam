import prisma from "../config/dbConnction.js"

export const checkIfExists = (name) => {
    return prisma.product.findFirst({
        where : {
            name: name
        }
    })
} 


// export const product = await prisma.product.create({
//       data: {
//         name,
//         description,
//         price: parseFloat(price),
//         productImage: toDataUri(req.file?.path),
//         quantityInStock: parseFloat(quantityInStock),
//       },
//     });


export const updateStock = async (quantityInStock, type , productId) => {
    const product = await prisma.product.findFirst({
        where: {
        id: Number(productId),
        },
    });

  if (!product) throw new Error("Product not found!");

  let updatedStock;

  if (type === "Increase") {
    updatedStock = product.quantityInStock + quantityInStock;
  } else if (type === "Decrease") {
    if (product.quantityInStock < quantityInStock || product.quantityInStock == quantityInStock) {
      throw new Error("Not enough stock to decrease!");
    }
    updatedStock = product.quantityInStock - quantityInStock;
  }

  const stockUpdate = await prisma.product.update({
    where: {
      id: Number(productId),
    },
    data: {
      quantityInStock: updatedStock,
    },
  });

  return stockUpdate ? true : false;

}



