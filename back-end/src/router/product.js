import { Router } from "express";

import { addProduct, deleteProductById, getAllProduct, updateProduct,getProductById} from "../controller/product.js";
import { upload } from "../lib/upload.js";

const router = Router()

router.post("/", upload.single("productImage"),addProduct)
router.get("/", getAllProduct)
router.put("/:id", updateProduct)
router.delete("/:id", deleteProductById)
router.get("/:id", getProductById)

export default router