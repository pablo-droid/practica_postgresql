/**
 * A response body that carries a payload.
 * @typedef {object} SuccessBody
 * @property {true} ok - Always `true` on success.
 * @property {*} data - Returned resource or list of resources.
 */

/**
 * A response body that describes a failure.
 * @typedef {object} ErrorBody
 * @property {false} ok - Always `false` on failure.
 * @property {string} msg - Human-readable error message.
 */

/**
 * Logs an unexpected error and replies with a generic `500` response.
 * @param {Error} error - Error thrown by a model or the database.
 * @param {import("express").Response} res - Express response object.
 * @returns {void}
 */
export const handleServerError = (error, res) => {
    console.log(error);
        res.status(500).json({
            ok: false,
            msg: "Server error."
    });
};
