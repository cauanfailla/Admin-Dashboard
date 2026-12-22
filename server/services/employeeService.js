import { create, findByCompanyId, findById, updateDepartureDate, partialUpdate, remove } from "../models/employee.js"
import { findPositionId } from "../models/positions.js"
import { format } from "date-fns"

export async function createEmployee(company_id, data) {
    const employee = await create(company_id, data)
    return employee
}

export async function terminateEmployee(employee_id, company_id) {
    if (!employee_id) throw { status: 400, message: "Employee ID required" }
    const result = await updateDepartureDate(employee_id, format(new Date(), 'yyyy-MM-dd'), company_id)
    return result
}

export async function getEmployeesByCompanyId(company_id) {
    if (!company_id) throw { status: 400, message: "Company ID required" }
    const employees = await findByCompanyId(company_id)
    return employees
}

export async function getEmployeeById(id) {
    if (!id) throw { status: 400, message: "Employee ID required" }
    const employee = await findById(id)
    return employee
}

export async function partialUpdateEmployee(id, data) {
    const employee = await partialUpdate(id, data)
    return employee
}

export async function deleteEmployee(id, company_id) {
    const employee = await remove(id, company_id)
    return employee
}