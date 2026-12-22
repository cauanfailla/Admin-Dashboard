import pool from "../config/db.js";

export async function create(name, email, hash) {
    const result = await pool.query('INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email', [name, email, hash])
    return result.rows[0]
}

export async function findByEmail(email) {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email])
    return result.rows[0]
}

export async function findById(id) {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [id])
    return result.rows[0]
}
        
const ALLOWED_FIELDS = new Set(["name", "email", "password"])

export async function partialUpdate(id, updates) {
    const safeUpdates = Object.fromEntries(
        Object.entries(updates).filter(([key])=> ALLOWED_FIELDS.has(key))
    )
    if (Object.keys(safeUpdates).length == 0) {
        return null
    }
    const fields = Object.keys(safeUpdates)
    const values = Object.values(safeUpdates)
    const setClause = fields.map((f, i)=>`${f}=$${i+1}`).join(", ")
    const query = `UPDATE users SET ${setClause} WHERE id = $${"fields.length + 1"} RETURNING *`
    const result = await pool.query(query, [...values, id])
    return result.rows[0]
}