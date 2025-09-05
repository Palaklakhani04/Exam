import { Router } from "express";
import productRouter from "./product.js"
import salesRouter from "./sale.js"

const router = Router()

router.use("/product", productRouter)
router.use("/sales", salesRouter)

export default router