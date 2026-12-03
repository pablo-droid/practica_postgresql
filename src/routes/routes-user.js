import { Router } from "express";
import { body} from "express-validator";
import { validateInputs } from "../middlewares/validate-inputs.js";
import { createUser, getUserProfile, loginUser, renewToken } from "../controllers/controllers-user.js";

const router = Router();

router.post("/new", [
    body("name", "el nombre de usuario no es valido.").trim().notEmpty(),
    body("email", "el email no es valido.").trim().notEmpty(),
    body("password", "la contrasena no es valida.").trim().notEmpty(),
    validateInputs
],
createUser);
router.post("/", loginUser);
router.get("/renew", renewToken);
router.get("/profile", getUserProfile);

export default router;
