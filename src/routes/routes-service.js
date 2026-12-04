import { Router } from "express";
import { param, body} from "express-validator";
import { validateInputs } from "../middlewares/validate-inputs.js";
import { validateJWT } from "../middlewares/validate-jwt.js";
import { validateRole } from "../middlewares/validate-role.js";
import { getServices, getServiceById, postService, putService, deleteService } from "../controllers/controllers-service.js";

const router = Router();

/**
 * @openapi
 * /services:
 *   get:
 *     tags: [Services]
 *     summary: List all services
 *     responses:
 *       200:
 *         description: Services retrieved successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok: { type: boolean, example: true }
 *                 data:
 *                   type: array
 *                   items: { $ref: "#/components/schemas/Service" }
 *       500: { $ref: "#/components/responses/ServerError" }
 */
router.get("/services", getServices);

/**
 * @openapi
 * /services/{id}:
 *   get:
 *     tags: [Services]
 *     summary: Get a service by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Service found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok: { type: boolean, example: true }
 *                 data: { $ref: "#/components/schemas/Service" }
 *       404: { $ref: "#/components/responses/NotFound" }
 *       500: { $ref: "#/components/responses/ServerError" }
 */
router.get("/services/:id", [
    param("id", "id debe ser un numero entero.").isInt(),
    validateInputs
],
getServiceById);

/**
 * @openapi
 * /services:
 *   post:
 *     tags: [Services]
 *     summary: Create a service
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: "#/components/schemas/ServiceInput" }
 *     responses:
 *       201:
 *         description: Service created.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok: { type: boolean, example: true }
 *                 data: { $ref: "#/components/schemas/Service" }
 *       409: { $ref: "#/components/responses/Conflict" }
 *       500: { $ref: "#/components/responses/ServerError" }
 */
router.post("/services", [
    validateJWT,
    body("name", "debes escribir el nombre del servicio.").trim().notEmpty(),
    body("description", "debes escribir una descripcion.").trim().notEmpty(),
    validateInputs
],
postService);

/**
 * @openapi
 * /services/{id}:
 *   put:
 *     tags: [Services]
 *     summary: Update a service
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: "#/components/schemas/ServiceInput" }
 *     responses:
 *       200:
 *         description: Service updated.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok: { type: boolean, example: true }
 *                 data: { $ref: "#/components/schemas/Service" }
 *       404: { $ref: "#/components/responses/NotFound" }
 *       500: { $ref: "#/components/responses/ServerError" }
 */
router.put("/services/:id", [
    validateJWT,
    param("id", "id debe ser un numero entero.").isInt(),
    body("name", "debes escribir el nombre del servicio.").trim().notEmpty(),
    body("description", "debes escribir una descripcion.").trim().notEmpty(),
    validateInputs
],
putService);

/**
 * @openapi
 * /services/{id}:
 *   delete:
 *     tags: [Services]
 *     summary: Delete a service
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Service deleted.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok: { type: boolean, example: true }
 *                 data: { $ref: "#/components/schemas/Service" }
 *       404: { $ref: "#/components/responses/NotFound" }
 *       500: { $ref: "#/components/responses/ServerError" }
 */
router.delete("/services/:id", [
    validateJWT,
    validateRole("admin"),
    param("id", "id debe ser un numero entero.").isInt(),
    validateInputs
],
deleteService);

export default router;
