import pool from "../config/db.js";

export async function create(company_id, data) {
    const {first_name, last_name, email, hire_date, salary, status, position_id, birth_date, phone_number, gender, address, country} = data
    const values = [company_id, first_name, last_name, email, hire_date, salary, status, position_id, birth_date, phone_number, gender, address, country]
    const result = await pool.query( `WITH inserted_employee AS (INSERT INTO employees (company_id, first_name, last_name, email, hire_date, salary, status, position_id, department_id, birth_date, phone, gender, address, country) SELECT $1, $2, $3, $4, $5, $6, $7, $8, p.department_id, $9, $10, $11, $12, $13 FROM positions p WHERE p.id = $8 RETURNING *) SELECT e.id, e.first_name, e.last_name, e.email, e.status, e.salary, e.hire_date, e.birth_date, pos.name AS position, dep.name AS department FROM inserted_employee e JOIN positions pos ON pos.id = e.position_id JOIN departments dep ON dep.id = e.department_id`, values)
    return result.rows[0]
}
  
export async function updateDepartureDate(employee_id, date, company_id) {  
    const result = await pool.query("UPDATE employees SET departure_date = $1 WHERE id = $2 AND company_id = $3", [date, employee_id, company_id])
    return result.rows
}

export async function findByCompanyId(company_id) {
    const result = await pool.query(`SELECT e.id, e.first_name, e.last_name, e.email, e.status, p.title AS position, e.salary, e.hire_date, e.birth_date, e.phone, e.country, e.address, e.gender FROM employees e LEFT JOIN positions p ON e.position_id = p.id WHERE e.company_id = $1 ORDER BY e.id; `, [company_id])
    return result.rows
}
 
export async function findById(id) {
    const result = await pool.query(`SELECT e.id, e.first_name, e.last_name, e.email, e.status, e.position_id, p.title AS position, e.salary, e.hire_date, e.birth_date, e.phone, e.country, e.address, e.gender FROM employees e LEFT JOIN positions p ON e.position_id = p.id WHERE e.id = $1`, [id])
    return result.rows[0]
}

const ALLOWED_FIELDS = new Set(["first_name", "last_name", "email", "hire_date", "salary", "status", "position_id", "department_id", "birth_date", "phone", "gender", "address", "country"])

export async function partialUpdate(id, updates) {
    const safeUpdates = Object.fromEntries(
        Object.entries(updates).filter(([key]) => ALLOWED_FIELDS.has(key))
    )
    if (Object.keys(safeUpdates).length == 0) {
        return null
    }
    if(safeUpdates.position_id) {
        const result = await pool.query("SELECT * FROM positions WHERE id = $1", [safeUpdates.position_id])
        safeUpdates.department_id = result.rows[0]?.department_id
    }
    const fields = Object.keys(safeUpdates)
    const values = Object.values(safeUpdates)
    const setClause = fields.map((f, i)=>`${f}=$${i+1}`).join(", ")
    const query = `UPDATE employees SET ${setClause} WHERE id = $${fields.length + 1} RETURNING *`
    const result = await pool.query(query, [...values, id])
    return result.rows[0]
}

export async function remove(id, company_id) {
    const result = await pool.query(`DELETE FROM employees WHERE id = $1 AND company_id = $2`, [id, company_id])
    return result
}