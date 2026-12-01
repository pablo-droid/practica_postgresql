const DEFAULT_ORIGINS = ["http://localhost:3000", "http://localhost:5173"];

/**
 * Origins allowed to consume the API. Configure them in `.env`
 * as a comma-separated list: `CORS_ORIGINS=https://app.com,https://admin.com`.
 * @type {string[]}
 */
const allowedOrigins = (process.env.CORS_ORIGINS ?? DEFAULT_ORIGINS.join(","))
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

/**
 * CORS options shared by every route of the API.
 * @see https://www.npmjs.com/package/cors#configuration-options
 * @type {import("cors").CorsOptions}
 */
export const corsOptions = {
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes("*") || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        return callback(new Error(`Origin ${origin} is not allowed by CORS.`));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    exposedHeaders: ["Content-Length"],
    credentials: true,
    maxAge: 86_400,
    optionsSuccessStatus: 204,
};
