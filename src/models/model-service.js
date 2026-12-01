import { pool } from "../config/dbpostgresql.js";

/**
 * A row of the `services` table.
 * @typedef {object} ServiceRow
 * @property {number} id - Auto-generated identifier.
 * @property {string} name - Service name (unique).
 * @property {string} description - Service description.
 */

/**
 * Data-access layer for the `services` table.
 * @type {object}
 */
export const Service = {
    /**
     * Retrieves every service.
     * @returns {Promise<ServiceRow[]>} All rows in the table.
     * @throws {Error} If the database query fails.
     */
    async find() {
        try {
            const query = `SELECT * FROM services;`;
            const result = await pool.query(query);
            return result.rows;
        } catch (error) {
            throw error;
        }
    },

    /**
     * Finds a single service by its name.
     * @param {string} name - Service name to look for.
     * @returns {Promise<ServiceRow|undefined>} The matching service, or `undefined`.
     * @throws {Error} If the database query fails.
     */
    async findOne(name) {
        try {
            const query = `SELECT * FROM services WHERE name = $1 LIMIT 1;`;
            const result = await pool.query(query, [name]);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    },

    /**
     * Inserts a new service. An empty description is stored as `'No hay descripcion.'`.
     * @param {string} name - Service name.
     * @param {string} description - Service description.
     * @returns {Promise<ServiceRow>} The newly created service.
     * @throws {Error} If the database query fails.
     */
    async create(name, description) {
        try {
            const query =
            `INSERT INTO services (name, description)
            VALUES ($1, COALESCE($2, 'No hay descripcion.'))
            RETURNING *;`;
            const result = await pool.query(query, [name, description]);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    },

    /**
     * Finds a single service by its identifier.
     * @param {number|string} id - Service identifier.
     * @returns {Promise<ServiceRow|undefined>} The matching service, or `undefined`.
     * @throws {Error} If the database query fails.
     */
    async findById(id) {
        try {
            const query = `SELECT * FROM services WHERE id = $1 LIMIT 1;`;
            const result = await pool.query(query, [id]);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    },

    /**
     * Replaces the mutable fields of a service.
     * @param {number|string} id - Service identifier.
     * @param {string} name - New service name.
     * @param {string} description - New service description.
     * @returns {Promise<ServiceRow|undefined>} The updated service, or `undefined` if not found.
     * @throws {Error} If the database query fails.
     */
    async findByIdAndUpdate(id, name, description) {
        try {
            const query = 
            `UPDATE services
            SET name = $2, description = $3
            WHERE id = $1
            RETURNING *;`;
            const result = await pool.query(query, [id, name, description]);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    },

    /**
     * Deletes a service by its identifier.
     * @param {number|string} id - Service identifier.
     * @returns {Promise<ServiceRow|undefined>} The deleted service, or `undefined` if not found.
     * @throws {Error} If the database query fails.
     */
    async findByIdAndDelete(id) {
        try {
            const query = `DELETE FROM services WHERE id = $1 RETURNING *;`;
            const result = await pool.query(query, [id]);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    },
};
