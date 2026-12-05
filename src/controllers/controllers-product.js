import { Product } from "../models/model-product.js";
import { uploadImage, deleteImage } from "../config/cloudinary.js";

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
    let uploadedImage = null;
    try {
        const {name, description, price} = req.body;
        const existingProduct = await Product.findOne(name);
        if (existingProduct) {
            const error = new Error("Product already exists.");
            error.status = 409;
            throw error;
        }

        uploadedImage = await uploadImage(req.file);

        const newProduct = await Product.create(
            name,
            description,
            price,
            uploadedImage?.url ?? null,
            uploadedImage?.publicId ?? null
        );

        res.status(201).json({
            ok: true,
            data: newProduct
        });
    } catch (error) {
        if (uploadedImage?.publicId) {
            await deleteImage(uploadedImage.publicId);
        }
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
    let uploadedImage = null;
    try {
        const id = req.params.id;
        const existingProduct = await Product.findById(id);
        if (!existingProduct) {
            const error = new Error(`Nothing found with id: ${id}`);
            error.status = 404;
            throw error;
        }

        uploadedImage = await uploadImage(req.file);

        const {name, description, price} = req.body;
        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            name,
            description,
            price,
            uploadedImage?.url,
            uploadedImage?.publicId
        );

        if (!updatedProduct) {
            const error = new Error(`Nothing found with id: ${id}`);
            error.status = 404;
            throw error;
        }

        if (uploadedImage && existingProduct.imagepublicid) {
            await deleteImage(existingProduct.imagepublicid);
        }

        res.status(200).json({
            ok: true,
            data: updatedProduct
        });
    } catch (error) {
        if (uploadedImage?.publicId) {
            await deleteImage(uploadedImage.publicId);
        }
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

        await deleteImage(queryProduct.imagepublicid);

        res.status(200).json({
            ok: true,
            data: queryProduct
        });
    } catch (error) {
        next(error);
    }
};
