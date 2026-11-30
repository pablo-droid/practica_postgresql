import { pool } from "../config/dbpostgresql.js";

export const Product = {
    async find() {
        try {
            const query = `SELECT * FROM products;`;
            const result = await pool.query(query);
            return result.rows;
        } catch (error) {
            throw error;
        }
    },

    async findOne(name) {
        try {
            const query = `SELECT * FROM products WHERE name = $1 LIMIT 1;`;
            const result = await pool.query(query, [name]);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    },

    async create(name, description, price) {
        try {
            const query =
            `INSERT INTO products (name, description, price)
            VALUES ($1, COALESCE($2, 'No hay descripcion.'), $3)
            RETURNING *;`;
            const result = await pool.query(query, [name, description, price]);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    },

    async findById(id) {
        try {
            const query = `SELECT * FROM products WHERE id = $1 LIMIT 1;`;
            const result = await pool.query(query, [id]);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    },

    async findByIdAndUpdate(id, name, description, price) {
        try {
            const query = 
            `UPDATE products
            SET name = $2, description = $3, price = $4
            WHERE id = $1
            RETURNING *;`;
            const result = await pool.query(query, [id, name, description, price]);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    },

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