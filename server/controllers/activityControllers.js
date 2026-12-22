import { findByCompanyId } from "../models/activity.js"

export async function getActivity(req, res, next) {
    try {
        const {limit} = req.query
        const result = await findByCompanyId(limit, req.user.company_id)
        return res.status(200).json(result)
    } catch (error) {
        next(error)
    }
}