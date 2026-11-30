import { Service } from "../models/model-service.js";
import { handleServerError } from "./controllers-common.js";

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