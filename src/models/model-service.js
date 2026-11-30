import { pool } from "../config/dbpostgresql.js";

export const Service = {
    async find() {
        try {
            const query = `SELECT * FROM services;`;
            const result = await pool.query(query);
            return result.rows;
        } catch (error) {
            throw error;
        }
    },

    async findOne(name) {
        try {
            const query = `SELECT * FROM services WHERE name = $1 LIMIT 1;`;
            const result = await pool.query(query, [name]);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    },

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

    async findById(id) {
        try {
            const query = `SELECT * FROM services WHERE id = $1 LIMIT 1;`;
            const result = await pool.query(query, [id]);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    },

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