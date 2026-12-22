import {partialUpdate, getById} from "../models/company.js"
import { companySchema } from "../validation/companySchema.js"

export async function partialUpdateCompany(req, res, next) {
    try {
        const parsed = companySchema.safeParse(req.body)
        if (!parsed.success) return res.status(400).json({message: "Validation error", erros: parsed.error.format()})
        const result = await partialUpdate(req.user.company_id, parsed.data)
        return res.status(200).json(result)
    } catch (err) {
        return next(err)
    }
}

export async function getCompany(req, res, next) {
    try {
        const result = await getById(req.user.company_id)
        return res.status(200).json(result)
    } catch (err) {
        return next(err)
    }
}