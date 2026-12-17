import jwt from "jsonwebtoken";

export const validateJWT = (req, res, next) => {
    const authorization = req.header("Authorization");
    const bearerToken = authorization?.startsWith("Bearer ") ? authorization.split(" ")[1] : null;
    const token = req.cookies?.token || bearerToken;
    
    try {
        const payload = jwt.verify(token, process.env.TOKEN_KEY);
        req.user = {
            uid: payload.uid,
            role: payload.role
        };
    } catch (error) {
        const err = new Error("Invalid token.");
        err.status = 401;
        return next(err);
    }

    next();
};