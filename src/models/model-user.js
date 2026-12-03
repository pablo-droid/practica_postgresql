import { pool } from "../config/dbpostgresql.js";

export const User = {
    async create(name, email, password, role = "user") {
        try {
            const query =
            `INSERT INTO users (name, email, password, role)
            VALUES ($1, $2, $3, $4)
            RETURNING *;`;
            const result = await pool.query(query, [name, email, password, role]);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    },

    async find(email) {
        try {
            const query = `SELECT * FROM users WHERE email = $1 LIMIT 1;`;
            const result = await pool.query(query, [email]);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    }
};
