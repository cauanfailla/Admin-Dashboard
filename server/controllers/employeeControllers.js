import * as employeeService from "../services/employeeService.js"
import { employeeSchema } from "../validation/employeeSchema.js"
import { updateEmployeeSchema } from "../validation/employeeSchema.js"

export async function addEmployee(req, res, next) {
    try {
        const parsed = employeeSchema.safeParse(req.body)
        if(!parsed.success) return res.status(400).json({message: "Validation error", erros: parsed.error.format()})
        const result = await employeeService.createEmployee(req.user.company_id, parsed.data)
        return res.status(201).json(result)
    } catch (err) {
        return next(err)
    }
}

export async function terminateEmployee(req, res, next) {
    try {
        const {employee_id} = req.body
        const result = await employeeService.terminateEmployee(employee_id, req.user.company_id)
        return res.status(204).json({ success: true })
    } catch (err) {
        return next(err)
    }
}

export async function getAllEmployees(req, res, next) {
    console.log("here")
    try {
        const result = await employeeService.getEmployeesByCompanyId(req.user.company_id)
        return res.status(200).json(result)
    } catch (err) {
        return next(err)
    }
}

export async function getEmployee(req, res, next) {
    try {
        const {id} = req.params
        const result = await employeeService.getEmployeeById(id)
        return res.status(200).json(result)
    } catch (err) {
        return next(err)
    }
}

export async function partialUpdateEmployee(req, res, next) {
    try {
        const parsed = updateEmployeeSchema.safeParse(req.body)
        if (!parsed.success) return res.status(400).json({message: "Validation error", erros: parsed.error.format()})
        const {id} = req.params
        const result = await employeeService.partialUpdateEmployee(id, parsed.data)
        return res.status(200).json(result)
    } catch (err) {
        return next(err)
    }
}

export async function deleteEmployee(req, res, next) {
    try {   
        const {id} = req.params
        const result = await employeeService.deleteEmployee(id, req.user.company_id)
        return res.status(204).send()
    } catch (err) {
        return next(err)
    }
}