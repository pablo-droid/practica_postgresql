import path from "node:path";
import { fileURLToPath } from "node:url";
import swaggerJSDoc from "swagger-jsdoc";
import { responses, schemas } from "../docs/schemas.js";

/* Paths are resolved from the project root, where npm scripts are executed. */
const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const fromRoot = (target) => path.relative(rootDir, target).replaceAll("\\", "/");

/**
 * Single source of truth for the API version. Mounted under `/api/v1`.
 * @type {string}
 */
export const API_VERSION = "v1";

/**
 * Semantic version of the documented contract. Bump it whenever the
 * endpoints or payloads change (following semver).
 * @type {string}
 */
export const DOC_VERSION = "1.0.0";

/**
 * OpenAPI 3 definition generated from the `@openapi` JSDoc annotations
 * found in `src/routes` and `src/docs`.
 * @type {object}
 */
export const swaggerSpec = swaggerJSDoc({
    definition: {
        openapi: "3.0.3",
        info: {
            title: "Services & Products API",
            version: DOC_VERSION,
            description:
                "REST API to manage products and services stored in PostgreSQL. " +
                "All endpoints are versioned under `/api/v1`.",
        },
        servers: [
            {
                url: `https://practica-postgresql-twwa.onrender.com/api/${API_VERSION}`,
                description: `Produccion en Render (version ${API_VERSION})`,
            },
            { url: `/api/${API_VERSION}`, description: `Servidor actual (version ${API_VERSION})` },
        ],
        tags: [
            { name: "Products", description: "Product management" },
            { name: "Services", description: "Service management" },
        ],
        components: { schemas, responses },
    },
    apis: [
        fromRoot(path.join(rootDir, "src/routes/*.js")),
        fromRoot(path.join(rootDir, "src/docs/*.js")),
    ],
});
