import pool from "../config/db.js";

export async function findMonthlyHires(company_id) {
    const result = await pool.query(`SELECT TO_CHAR(hire_date, 'Mon') AS month_name, EXTRACT(MONTH FROM hire_date) AS month_number, COUNT(*) AS hires FROM employees WHERE company_id = $1 GROUP BY month_name, month_number ORDER BY month_number`, [company_id])
    return result.rows
}

export async function findMonthlyDeparture(company_id) {
    const result = await pool.query(`SELECT TO_CHAR(departure_date, 'Mon') AS month_name, EXTRACT(MONTH FROM departure_date) AS month_number, COUNT(*) AS departures FROM employees WHERE company_id = $1 AND departure_date IS NOT NULL GROUP BY month_name, month_number ORDER BY month_number`, [company_id])
    return result.rows
}


export async function findMonthlyLeaves(company_id) {
    const result = await pool.query(`SELECT TO_CHAR(start_date, 'Mon') AS month_name, EXTRACT(MONTH FROM start_date) AS month_number, COUNT(*) AS leaves FROM leaves WHERE company_id = $1 GROUP BY month_name, month_number ORDER BY month_number`, [company_id])
    return result.rows
}

export async function findStatus(company_id) {
    const result = await pool.query(`SELECT status, COUNT(*) AS count FROM employees WHERE company_id = $1 GROUP BY status`, [company_id])
    return result.rows
}

export async function findAvgSalary(company_id) {
    const result = await pool.query(`SELECT d.name AS department_name, ROUND(AVG(salary), 2) AS average_salary FROM employees e JOIN departments d ON e.department_id = d.id WHERE e.company_id = $1 GROUP BY d.name`, [company_id])
    return result.rows
}

export async function findDepartmentEmployees(company_id) {
    const result = await pool.query(`SELECT d.name AS department_name, COUNT(*) AS count FROM employees e JOIN departments d ON e.department_id = d.id WHERE e.company_id = $1 GROUP BY d.name`, [company_id])
    return result.rows
}
