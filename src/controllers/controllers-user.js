import bcrypt from "bcrypt";
import { User } from "../models/model-user.js";
import { makeJWT, sendTokenCookie } from "../helpers/tokens.js";

export const createUser = async (req, res, next) => {
    try {
        const {name, email, password} = req.body;
        const existingUser = await User.find(email);
        if (existingUser) {
            const error = new Error(`User with email: ${email} already exists.`);
            error.status = 409;
            throw error;
        }

        const hash = await bcrypt.hash(password, 10);
        const data = await User.create(name, email, hash);
        const token = await makeJWT({email: data.email, role: data.role});
        sendTokenCookie(res, token);

        res.status(201).json({
            ok: true,
            data,
            token
        });
    } catch (error) {
        next(error);
    }
};

export const loginUser = async (req, res, next) => {
    try {
        res.status(200).json({
            ok: true,
            data: "test"
        });
    } catch (error) {
        next(error);
    }
};

export const renewToken = async (req, res, next) => {
    try {
        res.status(200).json({
            ok: true,
            data: "test"
        });
    } catch (error) {
        next(error);
    }
};

export const getUserProfile = async (req, res, next) => {
    try {
        res.status(200).json({
            ok: true,
            data: "test"
        });
    } catch (error) {
        next(error);
    }
};