import { Product } from "../models/model-product.js";
import { handleServerError } from "./controllers-common.js";

export const getProducts = async (req, res) => {
    try {
        const queryProducts = await Product.find();
        res.status(200).json({
            ok: true,
            data: queryProducts
        });
    } catch (error) {
        handleServerError(error, res);
    }
};

export const getProductById = async (req, res) => {
    try {
        const id = req.params.id;
        const queryProduct = await Product.findById(id);
        if (queryProduct) {
            res.status(200).json({
                ok: true,
                data: queryProduct
            });
        } else {
            res.status(404).json({
                ok: false,
                msg: `Nothing found with id: ${id}`
            });
        }
    } catch (error) {
        handleServerError(error, res);
    }
};

export const postProduct = async (req, res) => {
    try {
        const queryProduct = await Product.findOne(req.body.name);
        if (queryProduct) {
            res.status(409).json({
                ok: false,
                msg: "Product already exists."
            });
        } else {
            const newProduct = await Product.create(req.body.name, req.body.description, req.body.price);
            res.status(201).json({
                ok: true,
                data: newProduct
            });
        }
    } catch (error) {
        handleServerError(error, res);
    }
};

export const putProduct = async (req, res) => {
    try {
        const id = req.params.id;
        const queryProduct = await Product.findByIdAndUpdate(id, req.body.name, req.body.description, req.body.price);
        if (queryProduct) {
            res.status(200).json({
                ok: true,
                data: queryProduct
            });
        } else {
            res.status(404).json({
                ok: false,
                msg: `Nothing found with id: ${id}`
            });
        }
    } catch (error) {
        handleServerError(error, res);
    }
};

export const deleteProduct = async (req, res) => {
    try {
        const id = req.params.id;
        const queryProduct = await Product.findByIdAndDelete(id);
        if (queryProduct) {
            res.status(200).json({
                ok: true,
                data: queryProduct
            });
        } else {
            res.status(404).json({
                ok: false,
                msg: `Nothing found with id: ${id}`
            });
        }
    } catch (error) {
        handleServerError(error, res);
    }
};