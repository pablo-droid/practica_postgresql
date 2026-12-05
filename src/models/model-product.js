import { pool } from "../config/dbpostgresql.js";

/**
 * A row of the `products` table.
 * @typedef {object} ProductRow
 * @property {number} id - Auto-generated identifier.
 * @property {string} name - Product name (unique).
 * @property {string} description - Product description.
 * @property {number} price - Product price.
 */

/**
 * Data-access layer for the `products` table.
 * @type {object}
 */
export const Product = {
    /**
     * Retrieves every product.
     * @returns {Promise<ProductRow[]>} All rows in the table.
     * @throws {Error} If the database query fails.
     */
    async find() {
        try {
            const query = `SELECT * FROM products;`;
            const result = await pool.query(query);
            return result.rows;
        } catch (error) {
            throw error;
        }
    },

    /**
     * Finds a single product by its name.
     * @param {string} name - Product name to look for.
     * @returns {Promise<ProductRow|undefined>} The matching product, or `undefined`.
     * @throws {Error} If the database query fails.
     */
    async findOne(name) {
        try {
            const query = `SELECT * FROM products WHERE name = $1 LIMIT 1;`;
            const result = await pool.query(query, [name]);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    },

    /**
     * Inserts a new product. An empty description is stored as `'No hay descripcion.'`.
     * @param {string} name - Product name.
     * @param {string} description - Product description.
     * @param {number} price - Product price.
     * @returns {Promise<ProductRow>} The newly created product.
     * @throws {Error} If the database query fails.
     */
    async create(name, description, price, filename, originalname, mimetype, size) {
        try {
            const query =
            `INSERT INTO products (name, description, price, filename, originalname, mimetype, size)
            VALUES ($1, COALESCE(NULLIF($2, ''), 'No hay descripcion.'), $3, $4, $5, $6, $7)
            RETURNING *;`;
            const result = await pool.query(query, [name, description, price, filename, originalname, mimetype, size]);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    },

    /**
     * Finds a single product by its identifier.
     * @param {number|string} id - Product identifier.
     * @returns {Promise<ProductRow|undefined>} The matching product, or `undefined`.
     * @throws {Error} If the database query fails.
     */
    async findById(id) {
        try {
            const query = `SELECT * FROM products WHERE id = $1 LIMIT 1;`;
            const result = await pool.query(query, [id]);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    },

    /**
     * Replaces the mutable fields of a product.
     * @param {number|string} id - Product identifier.
     * @param {string} name - New product name.
     * @param {string} description - New product description.
     * @param {number} price - New product price.
     * @returns {Promise<ProductRow|undefined>} The updated product, or `undefined` if not found.
     * @throws {Error} If the database query fails.
     */
    async findByIdAndUpdate(id, name, description, price, filename, originalname, mimetype, size) {
        try {
            const query = 
            `UPDATE products
            SET name = $2,
            description = COALESCE($3, description),
            price = $4,
            filename = COALESCE($5, filename),
            originalname = COALESCE($6, originalname),
            mimetype = COALESCE($7, mimetype),
            size = COALESCE($8, size)
            WHERE id = $1
            RETURNING *;`;
            const result = await pool.query(query, [id, name, description, price, filename, originalname, mimetype, size]);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    },

    /**
     * Deletes a product by its identifier.
     * @param {number|string} id - Product identifier.
     * @returns {Promise<ProductRow|undefined>} The deleted product, or `undefined` if not found.
     * @throws {Error} If the database query fails.
     */
    async findByIdAndDelete(id) {
        try {
            const query = `DELETE FROM products WHERE id = $1 RETURNING *;`;
            const result = await pool.query(query, [id]);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    },
};
