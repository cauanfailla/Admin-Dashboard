import pool from "../config/db.js"

const ALLOWED_FIELDS = new Set(["name", "email", "phone", "industry", "address"])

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
    const query = `UPDATE companies SET ${setClause} WHERE id = $${fields.length + 1} RETURNING *`
    const result = await pool.query(query, [...values, id])
    return result.rows[0]
}

export async function getById(id) {
    const result = await pool.query("SELECT name, email, phone, industry, address FROM companies WHERE id = $1", [id])
    return result.rows[0]
}