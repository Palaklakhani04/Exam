import { Router } from "express";
import { add , view, getById} from "../controller/sale.js";

const router = Router()

router.post("/", add)
router.get("/", view)
router.get("/:id", getById)

export default router