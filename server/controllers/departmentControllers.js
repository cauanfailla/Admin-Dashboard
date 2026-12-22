import {create, findByCompanyId, remove, partialUpdate} from "../models/department.js"
import {departmentSchema} from "../validation/roleSchema.js"

export async function addDepartment(req, res, next) {
    try {
        const parsed = departmentSchema.safeParse(req.body)
        if (!parsed.success) return res.status(400).json({message: "Validation error", erros: parsed.error.format()})
        const {name} = parsed.data
        const result = await create(name, req.user.company_id)
        return res.status(201).json(result)
    } catch (err) {
        return next(err)
    }
}

export async function getDepartments(req, res, next) {
    try {
        const result = await findByCompanyId(req.user.company_id)
        return res.status(200).json(result)
    } catch (err) {
        return next(err)
    }
}

export async function deleteDepartment(req, res, next) {
    try {
        const {id} = req.params
        const result = await remove(id, req.user.company_id)
        return res.status(204).send()
    } catch (err) {
        return next(err)
    }
}

export async function partialUpdateDepartment(req, res, next) {
    try {
        const parsed = departmentSchema.safeParse(req.body)
        if (!parsed.success) return res.status(400).json({message: "Validation error", erros: parsed.error.format()})
        const {id} = req.params
        const result = await partialUpdate(id, parsed.data)
        return res.status(200).json(result)
    } catch (err) {
        return next(err)
    }
}