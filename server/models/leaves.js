import pool from "../config/db.js";

export async function create(employee_id, start_date, end_date, type, status, approved_by, company_id) {
    const result = await pool.query(`WITH inserted_leaves AS (INSERT INTO leaves (employee_id, start_date, end_date, type, status, approved_by, company_id) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *) SELECT l.employee_id, l.start_date, l.end_date, l.type, l.status, l.approved_by, l.company_id, u.role FROM inserted_leaves l JOIN users u ON u.id = l.approved_by`, [employee_id, start_date, end_date, type, status, approved_by, company_id])
    return result.rows[0]
}

export async function findByEmployeeId(employee_id) {
    const result = await pool.query(`SELECT l.*, u.role FROM leaves l LEFT JOIN users u ON l.approved_by = u.id WHERE employee_id = $1`, [employee_id])
    return result.rows
}

export async function findLatestByEmployeeId(employee_id) {
    const result = await pool.query(`SELECT l.*, u.role FROM leaves l LEFT JOIN users u ON l.approved_by = u.id WHERE employee_id = $1 ORDER BY created_at DESC LIMIT 3`, [employee_id])
    return result.rows
}