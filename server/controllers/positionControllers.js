import { create, findByCompanyId, remove, partialUpdate } from "../models/positions.js"
import { positionSchema } from "../validation/roleSchema.js"

export async function addPosition(req, res, next) {
    try {
        const result = positionSchema.safeParse(req.body)
        if (!result.success) return res.status(400).json({message: "Validation error", erros: parsed.error.format()})
        const {department_id, name} = result.data
        const position = await create(name, department_id, req.user.company_id)
        return res.status(201).json(position) 
    } catch(err) {
        return next(err)
    }
}

export async function getPositions(req, res, next) {
    try {
        const positions = await findByCompanyId(req.user.company_id)
        return res.status(200).json(positions)
    } catch (err) {
        return next(err)
    }
}

export async function deletePositions(req, res, next) {
    try {
        const {id} = req.params
        console.log(id)
        const result = await remove(id, req.user.company_id)
        return res.status(204).send()
    } catch (err) {
        return next(err)
    }
}


export async function partialUpdatePosition(req, res, next) {
    try {
        const parsed = positionSchema.safeParse(req.body)
        if (!parsed.success) return res.status(400).json({message: "Validation error", erros: parsed.error.format()})
        const {id} = req.params
        const result = await partialUpdate(id, parsed.data)
        return res.status(200).json(result)
    } catch (err) {
        return next(err)
    }
}