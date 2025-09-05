import prisma from "../config/dbConnction.js";
import { message } from "../lib/response.js";
import { saleSchema } from "../lib/validation.js";

export const add = async (req, res) => {
  try {
    const { error } = saleSchema.validate(req.body);
    if (error) throw new Error(message.ERROR.PRODUCT.INVALIDE_INPUT);

    const { name, userId, address, phone, items } = req.body;

    let total = 0;
    let salesItems = [];

    for (let item of items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
      });

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found",
        });
      }

      if (product.quantityInStock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: "Choose less quantity",
        });
      }

      // update product stock
      await prisma.product.update({
        where: { id: product.id },
        data: { quantityInStock: product.quantityInStock - item.quantity },
      });

      const subtotal = product.price * item.quantity;
      total += subtotal;

      salesItems.push({
        productId: product.id,
        quantity: item.quantity,
        subtotal,
        price: product.price,
      });
    }

    // create sale
    const sale = await prisma.sale.create({
      data: {
        name,
        address,
        userId: Number(userId),
        phone,
        totalAmount: parseFloat(total),
      },
    });

    // create sale items
    await prisma.salesItem.createMany({
      data: salesItems.map((item) => ({
        ...item,
        saleId: sale.id,
      })),
    });

    return res.status(201).json({
      success: true,
      message: "Sale created successfully",
      data: { sale, salesItems },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: message.ERROR.SERVER,
      error: error.message,
    });
  }
};

export const view = async (req, res) => {
  try {
    const salesData = await prisma.sale.findMany({});
    if (!salesData) throw new Error("data not found");

    return res.status(201).json({
      success: true,
      salesData,
      message: "Sale fatched successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: message.ERROR.SERVER,
      error: error.message,
    });
  }
};

export const getById = async (req, res) => {
  try {
    const { id } = req.params;

    const salesProduct = await prisma.salesItem.findMany({
      where: {
        saleId: Number(id),
      },
    });

    const { totalAmount } = await prisma.sale.findFirst({
      where: {
        id: Number(id),
      },
    });

    return res.status(200).json({
      success: true,
      data: [...salesProduct, totalAmount],
      message: "data fetched successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: message.ERROR.SERVER,
    });
  }
};
