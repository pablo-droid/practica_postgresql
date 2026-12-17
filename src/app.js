import express from "express";
import "dotenv/config";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import swaggerUi from "swagger-ui-express";
import { corsOptions } from "./config/cors.config.js";
import { API_VERSION, swaggerSpec } from "./config/swagger.config.js";
import routerService from "./routes/routes-service.js";
import routerProduct from "./routes/routes-product.js";
import routerUser from "./routes/routes-user.js";
import { errorHandler } from "./middlewares/error-handler.js";
import { UPLOADS_DIR } from "./helpers/storage.js";

const app = express();
const PORT = process.env.PORT || 3000;

/* Cross-Origin Resource Sharing must run before the rest of the middleware. */
app.use(cors(corsOptions));

/* Security headers for every route. */
app.use(helmet());
app.use(express.urlencoded());
app.use(express.json());
app.use(cookieParser());

//app.use("/uploads", express.static(UPLOADS_DIR));

/* Interactive OpenAPI documentation. CSP is dropped only for these routes. */
app.get("/api-docs.json", (req, res) => res.json(swaggerSpec));
app.use(
    "/api-docs",
    (req, res, next) => {
        res.removeHeader("Content-Security-Policy");
        next();
    },
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

/* Versioned API: every resource lives under /api/<version>. */
app.use(`/api/${API_VERSION}`, routerService);
app.use(`/api/${API_VERSION}`, routerProduct);
app.use(`/api/${API_VERSION}/auth`, routerUser);

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`server running on port: ${PORT}`);
    console.log(`docs available at http://localhost:${PORT}/api-docs`);
});
