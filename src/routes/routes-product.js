import { Router } from "express";
import { param, body} from "express-validator";
import { validateInputs } from "../middlewares/validate-inputs.js";
import { validateJWT } from "../middlewares/validate-jwt.js";
import { validateRole } from "../middlewares/validate-role.js";
import { upload } from "../middlewares/upload.js";
import { getProducts, getProductById, postProduct, putProduct, deleteProduct } from "../controllers/controllers-product.js";

const router = Router();

/**
 * @openapi
 * /products:
 *   get:
 *     tags: [Products]
 *     summary: List all products
 *     responses:
 *       200:
 *         description: Products retrieved successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok: { type: boolean, example: true }
 *                 data:
 *                   type: array
 *                   items: { $ref: "#/components/schemas/Product" }
 *       500: { $ref: "#/components/responses/ServerError" }
 */
router.get("/products", getProducts);

/**
 * @openapi
 * /products/{id}:
 *   get:
 *     tags: [Products]
 *     summary: Get a product by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Product found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok: { type: boolean, example: true }
 *                 data: { $ref: "#/components/schemas/Product" }
 *       404: { $ref: "#/components/responses/NotFound" }
 *       500: { $ref: "#/components/responses/ServerError" }
 */
router.get("/products/:id", [
    param("id", "id debe ser un numero entero.").isInt(),
    validateInputs
],
getProductById);

/**
 * @openapi
 * /products:
 *   post:
 *     tags: [Products]
 *     summary: Create a product
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: "#/components/schemas/ProductInput" }
 *     responses:
 *       201:
 *         description: Product created.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok: { type: boolean, example: true }
 *                 data: { $ref: "#/components/schemas/Product" }
 *       409: { $ref: "#/components/responses/Conflict" }
 *       500: { $ref: "#/components/responses/ServerError" }
 */
router.post("/products", [
    validateJWT,
    upload.single("image"),
    body("name", "debes escribir el nombre del producto.").trim().notEmpty(),
    body("description", "la descripcion debe ser texto.").optional().trim(),
    body("price", "debes escribir un precio valido.").isFloat(),
    validateInputs
],
postProduct);

/**
 * @openapi
 * /products/{id}:
 *   put:
 *     tags: [Products]
 *     summary: Update a product
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: "#/components/schemas/ProductInput" }
 *     responses:
 *       200:
 *         description: Product updated.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok: { type: boolean, example: true }
 *                 data: { $ref: "#/components/schemas/Product" }
 *       404: { $ref: "#/components/responses/NotFound" }
 *       500: { $ref: "#/components/responses/ServerError" }
 */
router.put("/products/:id", [
    validateJWT,
    param("id", "id debe ser un numero entero.").isInt(),
    upload.single("image"),
    body("name", "debes escribir el nombre del producto.").trim().notEmpty(),
    body("description", "la descripcion debe ser texto.").optional().trim(),
    body("price", "debes escribir un precio valido.").isFloat(),
    validateInputs
],
putProduct);

/**
 * @openapi
 * /products/{id}:
 *   delete:
 *     tags: [Products]
 *     summary: Delete a product
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Product deleted.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok: { type: boolean, example: true }
 *                 data: { $ref: "#/components/schemas/Product" }
 *       404: { $ref: "#/components/responses/NotFound" }
 *       500: { $ref: "#/components/responses/ServerError" }
 */
router.delete("/products/:id", [
    validateJWT,
    validateRole("admin"),
    param("id", "id debe ser un numero entero.").isInt(),
    validateInputs
],
deleteProduct);

export default router;
