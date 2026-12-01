import { Service } from "../models/model-service.js";
import { handleServerError } from "./controllers-common.js";

/**
 * `GET /services` — lists every service.
 * @param {import("express").Request} req - Express request (unused).
 * @param {import("express").Response} res - Express response.
 * @returns {Promise<void>} Responds `200` with `{ ok: true, data: Service[] }`.
 */
export const getServices = async (req, res) => {
    try {
        const queryService = await Service.find();
        res.status(200).json({
            ok: true,
            data: queryService
        });
    } catch (error) {
        handleServerError(error, res);
    }
};

/**
 * `GET /services/:id` — retrieves a service by its identifier.
 * @param {import("express").Request} req - Express request with `params.id`.
 * @param {import("express").Response} res - Express response.
 * @returns {Promise<void>} Responds `200` with the service, or `404` if it does not exist.
 */
export const getServiceById = async (req, res) => {
    try {
        const id = req.params.id;
        const queryService = await Service.findById(id);
        if (queryService) {
            res.status(200).json({
                ok: true,
                data: queryService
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

/**
 * `POST /services` — creates a service from the request body.
 * @param {import("express").Request} req - Express request with `body.name` and `body.description`.
 * @param {import("express").Response} res - Express response.
 * @returns {Promise<void>} Responds `201` with the created service, or `409` if the name already exists.
 */
export const postService = async (req, res) => {
    try {
        const queryService = await Service.findOne(req.body.name);
        if (queryService) {
            res.status(409).json({
                ok: false,
                msg: "Service already exists."
            });
        } else {
            const newService = await Service.create(req.body.name, req.body.description);
            res.status(201).json({
                ok: true,
                data: newService
            });
        }
    } catch (error) {
        handleServerError(error, res);
    }
};

/**
 * `PUT /services/:id` — replaces the mutable fields of a service.
 * @param {import("express").Request} req - Express request with `params.id` and `body.name`, `body.description`.
 * @param {import("express").Response} res - Express response.
 * @returns {Promise<void>} Responds `200` with the updated service, or `404` if it does not exist.
 */
export const putService = async (req, res) => {
    try {
        const id = req.params.id;
        const queryService = await Service.findByIdAndUpdate(id, req.body.name, req.body.description);
        if (queryService) {
            res.status(200).json({
                ok: true,
                data: queryService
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

/**
 * `DELETE /services/:id` — deletes a service.
 * @param {import("express").Request} req - Express request with `params.id`.
 * @param {import("express").Response} res - Express response.
 * @returns {Promise<void>} Responds `200` with the deleted service, or `404` if it does not exist.
 */
export const deleteService = async (req, res) => {
    try {
        const id = req.params.id;
        const queryService = await Service.findByIdAndDelete(id);
        if (queryService) {
            res.status(200).json({
                ok: true,
                data: queryService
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
