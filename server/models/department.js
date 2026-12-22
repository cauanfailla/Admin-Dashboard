import pool from "../config/db.js";

export async function create(name, company_id) {
    const result = await pool.query('INSERT INTO departments (name, company_id) VALUES ($1, $2) RETURNING *',[name, company_id])
    return result.rows[0]
}

export async function findByCompanyId(company_id) {
    const result = await pool.query('SELECT d.id, d.name, COUNT(p.id) as total_positions FROM departments as d LEFT JOIN positions p ON p.department_id = d.id AND p.company_id = $1 GROUP BY d.id, d.name ORDER BY d.id', [company_id])
    return result.rows
}

export async function remove(id, company_id) {
    const result = await pool.query("DELETE FROM departments WHERE id = $1 AND company_id = $2", [id, company_id])
    return result
}

const ALLOWED_FIELDS = new Set(["name"])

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
    const query = `UPDATE departments SET ${setClause} WHERE id = $${fields.length + 1} RETURNING *`
    const result = await pool.query(query, [...values, id])
    return result.rows[0]
}