import { Router } from "express";
import { body} from "express-validator";
import { validateInputs } from "../middlewares/validate-inputs.js";
import { validateJWT } from "../middlewares/validate-jwt.js";
import { validateRole } from "../middlewares/validate-role.js";
import { createUser, getUserProfile, loginUser, renewToken, logoutUser } from "../controllers/controllers-user.js";

const router = Router();

router.post("/new", [
    body("name", "el nombre de usuario no es valido.").trim().notEmpty(),
    body("email", "el email no es valido.").isEmail(),
    body("password", "la contrasena no es valida.").trim().isLength({min: 6, max: 10}),
    validateInputs
],
createUser);

router.post("/", [
    body("email", "el email no es valido.").isEmail(),
    body("password", "la contrasena no es valida.").trim().isLength({min: 6, max: 10}),
    validateInputs
],
loginUser);

router.get("/renew", [
    validateJWT
],
renewToken);

router.get("/profile", [
    validateJWT,
    validateRole("admin")
],
getUserProfile);

router.post("/logout", logoutUser);

export default router;
