import { partialUpdate } from "../models/user.js"
import { updateAuthSchema } from "../validation/authSchema.js"


export function getUser(req, res) {
    return res.status(200).json(req.user)
}

export function partialUpdateUser(req, res, next) {
    try {
        const result = updateAuthSchema.safeParse(req.body) 
        if (!result.success) return res.status(400).json({message: "Validation error", erros: parsed.error.format()})
        const updates = result.data
        const user = partialUpdate(id, updates)
        return res.status(200).json(user)
    } catch (err) {
        return next(err)
    }
}