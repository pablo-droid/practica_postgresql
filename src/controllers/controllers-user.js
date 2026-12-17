import bcrypt from "bcrypt";
import { User } from "../models/model-user.js";
import { makeJWT, sendTokenCookie, clearTokenCookie } from "../helpers/tokens.js";

export const createUser = async (req, res, next) => {
    try {
        const {name, email, password} = req.body;
        const existingUser = await User.findByEmail(email);
        if (existingUser) {
            const error = new Error(`User with email: ${email} already exists.`);
            error.status = 409;
            throw error;
        }

        const salt = await bcrypt.genSalt(10); 
        const hash = bcrypt.hashSync(password, salt);
        const newUser = await User.create(name, email, hash);
        const token = await makeJWT({uid: newUser.id, role: newUser.role});
        sendTokenCookie(res, token);

        const data = {
            uid: newUser.id,
            name: newUser.name,
            email: newUser.email,
            role: newUser.role
        };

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
        const {email, password} = req.body;
        const existingUser = await User.findByEmail(email);
        if (!existingUser) {
            const error = new Error(`User not found with email: ${email}`);
            error.status = 400;
            throw error;
        }

        const passwordOk = bcrypt.compareSync(password, existingUser.password);
        if (!passwordOk) {
            const error = new Error(`Incorrect password.`);
            error.status = 400;
            throw error;
        }

        const token = await makeJWT({uid: existingUser.id, role: existingUser.role});
        sendTokenCookie(res, token);

        const data = {
            uid: existingUser.id,
            name: existingUser.name,
            email: existingUser.email,
            role: existingUser.role
        };

        res.status(200).json({
            ok: true,
            data,
            token
        });
    } catch (error) {
        next(error);
    }
};

export const renewToken = async (req, res, next) => {
    try {
        const {uid, role} = req.user;

        const token = await makeJWT({uid, role});
        sendTokenCookie(res, token);

        const data = {
            uid,
            role
        };

        res.status(200).json({
            ok: true,
            data,
            token
        });
    } catch (error) {
        next(error);
    }
};

export const getUserProfile = async (req, res, next) => {
    try {
        const {uid} = req.user;
        const existingUser = await User.findByID(uid);
        if (!existingUser) {
            const error = new Error(`User with id: ${uid} not found.`);
            error.status = 404;
            throw error;
        }

        const data = {
            uid: existingUser.id,
            name: existingUser.name,
            email: existingUser.email,
            role: existingUser.role
        };

        res.status(200).json({
            ok: true,
            data
        });
    } catch (error) {
        next(error);
    }
};

export const logoutUser = async (req, res, next) => {
    try {
        clearTokenCookie(res);

        res.status(200).json({
            ok: true
        });
    } catch (error) {
        next(error);
    }
};