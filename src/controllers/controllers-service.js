import { Service } from "../models/model-service.js";

/**
 * `GET /services` — lists every service.
 * @param {import("express").Request} req - Express request (unused).
 * @param {import("express").Response} res - Express response.
 * @returns {Promise<void>} Responds `200` with `{ ok: true, data: Service[] }`.
 */
export const getServices = async (req, res, next) => {
    try {
        const queryService = await Service.find();
        res.status(200).json({
            ok: true,
            data: queryService
        });
    } catch (error) {
        next(error);
    }
};

/**
 * `GET /services/:id` — retrieves a service by its identifier.
 * @param {import("express").Request} req - Express request with `params.id`.
 * @param {import("express").Response} res - Express response.
 * @returns {Promise<void>} Responds `200` with the service, or `404` if it does not exist.
 */
export const getServiceById = async (req, res, next) => {
    try {
        const id = req.params.id;
        const queryService = await Service.findById(id);
        if (queryService) {
            res.status(200).json({
                ok: true,
                data: queryService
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
 * `POST /services` — creates a service from the request body.
 * @param {import("express").Request} req - Express request with `body.name` and `body.description`.
 * @param {import("express").Response} res - Express response.
 * @returns {Promise<void>} Responds `201` with the created service, or `409` if the name already exists.
 */
export const postService = async (req, res, next) => {
    try {
        const queryService = await Service.findOne(req.body.name);
        if (queryService) {
            const error = new Error("Service already exists.");
            error.status = 409;
            throw error;
        } else {
            const newService = await Service.create(req.body.name, req.body.description);
            res.status(201).json({
                ok: true,
                data: newService
            });
        }
    } catch (error) {
        next(error);
    }
};

/**
 * `PUT /services/:id` — replaces the mutable fields of a service.
 * @param {import("express").Request} req - Express request with `params.id` and `body.name`, `body.description`.
 * @param {import("express").Response} res - Express response.
 * @returns {Promise<void>} Responds `200` with the updated service, or `404` if it does not exist.
 */
export const putService = async (req, res, next) => {
    try {
        const id = req.params.id;
        const queryService = await Service.findByIdAndUpdate(id, req.body.name, req.body.description);
        if (queryService) {
            res.status(200).json({
                ok: true,
                data: queryService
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
 * `DELETE /services/:id` — deletes a service.
 * @param {import("express").Request} req - Express request with `params.id`.
 * @param {import("express").Response} res - Express response.
 * @returns {Promise<void>} Responds `200` with the deleted service, or `404` if it does not exist.
 */
export const deleteService = async (req, res, next) => {
    try {
        const id = req.params.id;
        const queryService = await Service.findByIdAndDelete(id);
        if (queryService) {
            res.status(200).json({
                ok: true,
                data: queryService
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
