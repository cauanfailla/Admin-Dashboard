import pool from "../config/db.js";

export async function create(name, department_id, company_id) {
    const result = await pool.query("WITH inserted_positions AS (INSERT INTO positions (name, department_id, company_id) SELECT $1, $2, $3 RETURNING *) SELECT p.id, p.title, d.name AS department FROM inserted_positions p JOIN departments d ON d.id = p.department_id", [name, department_id, company_id])
    return result.rows[0]
}

export async function findByCompanyId(company_id) {
    const result = await pool.query("SELECT p.id, p.title, d.name AS department, d.id AS department_id,COUNT(e.id) AS total_employees FROM positions p LEFT JOIN departments d ON p.department_id = d.id LEFT JOIN employees e ON e.position_id = p.id AND e.company_id = p.company_id WHERE p.company_id = $1 GROUP BY p.id, p.title, d.id, d.name ORDER BY p.id", [company_id])
    return result.rows
}

export async function findPositionId(id) {
    const result = await pool.query("SELECT * FROM positions WHERE id = $1", [id])
    return result.rows[0]
}

export async function remove(id, company_id) {
    const result = await pool.query("DELETE FROM positions WHERE id = $1 AND company_id = $2", [id, company_id])
    return result
}

const ALLOWED_FIELDS = new Set(["name", "department_id"])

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
    const query = `UPDATE positions SET ${setClause} WHERE id = $${fields.length + 1} RETURNING *`
    const result = await pool.query(query, [...values, id])
    return result.rows[0]
}