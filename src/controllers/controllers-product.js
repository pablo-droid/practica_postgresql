import { Product } from "../models/model-product.js";
import { saveImage, deleteImage } from "../helpers/storage.js";

/**
 * `GET /products` — lists every product.
 * @param {import("express").Request} req - Express request (unused).
 * @param {import("express").Response} res - Express response.
 * @returns {Promise<void>} Responds `200` with `{ ok: true, data: Product[] }`.
 */
export const getProducts = async (req, res, next) => {
    try {
        const queryProducts = await Product.find();
        res.status(200).json({
            ok: true,
            data: queryProducts
        });
    } catch (error) {
        next(error);
    }
};

/**
 * `GET /products/:id` — retrieves a product by its identifier.
 * @param {import("express").Request} req - Express request with `params.id`.
 * @param {import("express").Response} res - Express response.
 * @returns {Promise<void>} Responds `200` with the product, or `404` if it does not exist.
 */
export const getProductById = async (req, res, next) => {
    try {
        const id = req.params.id;
        const queryProduct = await Product.findById(id);
        if (queryProduct) {
            res.status(200).json({
                ok: true,
                data: queryProduct
            });
        } else {
            const error = new Error(`Nothing found with id: ${id}`);
            error.status = 404;
            throw error;
        }
    } catch (error) {
        next(error);
    }
};

/**
 * `POST /products` — creates a product from the request body.
 * @param {import("express").Request} req - Express request with `body.name`, `body.description` and `body.price`.
 * @param {import("express").Response} res - Express response.
 * @returns {Promise<void>} Responds `201` with the created product, or `409` if the name already exists.
 */
export const postProduct = async (req, res, next) => {
    let uploadedFilename = null;
    try {
        const {name, description, price} = req.body;
        const queryProduct = await Product.findOne(name);
        if (queryProduct) {
            const error = new Error("Product already exists.");
            error.status = 409;
            throw error;
        }

        let originalname = null;
        let mimetype = null;
        let size = null;

        if (req.file) {
            uploadedFilename = await saveImage(req.file);
            originalname = req.file.originalname;
            mimetype = req.file.mimetype;
            size = req.file.size;
        }

        const newProduct = await Product.create(
            name,
            description,
            price,
            uploadedFilename,
            originalname,
            mimetype,
            size
        );
        uploadedFilename = null;

        res.status(201).json({
            ok: true,
            data: newProduct
        });
    } catch (error) {
        await deleteImage(uploadedFilename);
        next(error);
    }
};

/**
 * `PUT /products/:id` — replaces the mutable fields of a product.
 * @param {import("express").Request} req - Express request with `params.id` and `body.name`, `body.description`, `body.price`.
 * @param {import("express").Response} res - Express response.
 * @returns {Promise<void>} Responds `200` with the updated product, or `404` if it does not exist.
 */
export const putProduct = async (req, res, next) => {
    let uploadedFilename = null;
    try {
        const id = req.params.id;
        const existingProduct = await Product.findById(id);
        if (!existingProduct) {
            const error = new Error(`Nothing found with id: ${id}`);
            error.status = 404;
            throw error;
        }

        const {name, description, price} = req.body;

        let originalname = null;
        let mimetype = null;
        let size = null;

        if (req.file) {
            uploadedFilename = await saveImage(req.file);
            originalname = req.file.originalname;
            mimetype = req.file.mimetype;
            size = req.file.size;
        }

        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            name,
            description,
            price,
            uploadedFilename,
            originalname,
            mimetype,
            size
        );

        if (!updatedProduct) {
            const error = new Error(`Nothing found with id: ${id}`);
            error.status = 404;
            throw error;
        }

        const newFilename = uploadedFilename;
        uploadedFilename = null;

        if (newFilename && existingProduct.filename && newFilename !== existingProduct.filename) {
            await deleteImage(existingProduct.filename);
        }

        res.status(200).json({
            ok: true,
            data: updatedProduct
        });
    } catch (error) {
        await deleteImage(uploadedFilename);
        next(error);
    }
};

/**
 * `DELETE /products/:id` — deletes a product.
 * @param {import("express").Request} req - Express request with `params.id`.
 * @param {import("express").Response} res - Express response.
 * @returns {Promise<void>} Responds `200` with the deleted product, or `404` if it does not exist.
 */
export const deleteProduct = async (req, res, next) => {
    try {
        const id = req.params.id;
        const queryProduct = await Product.findByIdAndDelete(id);
        if (!queryProduct) {
            const error = new Error(`Nothing found with id: ${id}`);
            error.status = 404;
            throw error;
        }

        await deleteImage(queryProduct.filename);

        res.status(200).json({
            ok: true,
            data: queryProduct
        });
    } catch (error) {
        next(error);
    }
};
