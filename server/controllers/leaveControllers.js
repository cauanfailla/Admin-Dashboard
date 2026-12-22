import { create, findByEmployeeId, findLatestByEmployeeId } from "../models/leaves.js"
import { leaveSchema } from "../validation/leaveSchema.js"

export async function addLeave(req, res, next) {
    try {
        const result = leaveSchema.safeParse(req.body)
        if (!result.success) return res.status(400).json({message: "Validation error", erros: result.error.format()})
        const {employee_id, start_date, end_date, type, status} = result.data
        const leave = await create(employee_id, start_date, end_date, type, status, req.user.id, req.user.company_id)
        return res.status(201).json(leave)
    } catch (err) {
        return next(err)
    }
}

export async function getLeavesByEmployee (req, res, next) {
    try {
        const {employee_id} = req.query
        const leaves = await findByEmployeeId(employee_id)
        return res.status(200).json(leaves)
    } catch (err) {
        return next(err)
    }
}

export async function getLatestLeaves(req, res, next) {
    try {
        const {employee_id} = req.query
        const leaves = await findLatestByEmployeeId(employee_id)
        return res.status(200).json(leaves)
    } catch (err) {
        return next(err)
    }
}