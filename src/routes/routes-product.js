import {Router} from "express"
import { getProducts, getProductById, postProduct, putProduct, deleteProduct } from "../controllers/controllers-product.js";

const router = Router();

router.get("/products", getProducts);

router.get("/products/:id", getProductById);

router.post("/products", postProduct);

router.put("/products/:id", putProduct);

router.delete("/products/:id", deleteProduct);

export default router;