import pool from "../config/db.js"

export async function findByCompanyId(limit, company_id) {
    const result = await pool.query("SELECT * FROM (SELECT 'employee' AS type, e.id AS entity_id, CONCAT('Employee ', e.first_name, ' was created') AS message, e.created_at FROM employees e UNION ALL SELECT 'company' AS type, c.id AS entity_id, 'Company information was updated' AS message, c.updated_at AS created_at FROM companies c) activity ORDER BY created_at DESC LIMIT $1", [limit])
    return result.rows
}