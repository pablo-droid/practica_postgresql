/**
 * Reusable OpenAPI components (schemas and responses) for the API docs.
 * @type {Record<string, any>}
 */
export const schemas = {
    Product: {
        type: "object",
        required: ["id", "name", "price"],
        properties: {
            id: { type: "integer", example: 1 },
            name: { type: "string", example: "Laptop" },
            description: { type: "string", example: "14-inch laptop" },
            price: { type: "number", format: "float", example: 1299.99 },
        },
    },
    Service: {
        type: "object",
        required: ["id", "name"],
        properties: {
            id: { type: "integer", example: 1 },
            name: { type: "string", example: "Technical support" },
            description: { type: "string", example: "Remote assistance" },
        },
    },
    ProductInput: {
        type: "object",
        required: ["name", "price"],
        properties: {
            name: { type: "string", example: "Laptop" },
            description: { type: "string", example: "14-inch laptop" },
            price: { type: "number", format: "float", example: 1299.99 },
        },
    },
    ServiceInput: {
        type: "object",
        required: ["name"],
        properties: {
            name: { type: "string", example: "Technical support" },
            description: { type: "string", example: "Remote assistance" },
        },
    },
    SuccessResponse: {
        type: "object",
        properties: {
            ok: { type: "boolean", example: true },
            data: {},
        },
    },
    ErrorResponse: {
        type: "object",
        properties: {
            ok: { type: "boolean", example: false },
            msg: { type: "string", example: "Nothing found with id: 1" },
        },
    },
};

/**
 * Reusable OpenAPI responses referenced from the route annotations.
 * @type {Record<string, any>}
 */
export const responses = {
    ServerError: {
        description: "Unexpected server or database error.",
        content: {
            "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } },
        },
    },
    NotFound: {
        description: "Resource not found.",
        content: {
            "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } },
        },
    },
    Conflict: {
        description: "Resource already exists.",
        content: {
            "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } },
        },
    },
};
