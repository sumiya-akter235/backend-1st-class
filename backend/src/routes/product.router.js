import express from "express"
import { createdproduct } from "../controllers/product.controller";

const router = express.Router()

router.post("/create",createdproduct)

export default router;