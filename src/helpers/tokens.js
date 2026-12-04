import "dotenv/config";
import jwt from "jsonwebtoken";

export const makeJWT = (payload) => {
    return new Promise((resolve, reject) => {
        jwt.sign(
            payload,
            process.env.TOKEN_KEY,
            {algorithm: "HS256", expiresIn: "1h"},
            (error, token) => {
                if (error) {
                    console.log(error);
                    reject(`Could not generate token: ${error}`);
                } else {
                    resolve(token);
                }
            }
        );
    });
};

export const sendTokenCookie = (res, token) => {
    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 1 * 60 * 60 * 1000
    });
};