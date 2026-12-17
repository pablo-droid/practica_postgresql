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
    const isProduction = process.env.NODE_ENV === "production";
    res.cookie("token", token, {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
        maxAge: 1 * 60 * 60 * 1000
    });
};

export const clearTokenCookie = (res) => {
    const isProduction = process.env.NODE_ENV === "production";
    res.clearCookie("token", {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
    });
};