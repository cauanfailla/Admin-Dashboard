import { findMonthlyHires, findMonthlyDeparture, findStatus, findAvgSalary, findDepartmentEmployees, findMonthlyLeaves } from "../models/employeeStats.js"

export async function getMonthlyHires(req, res, next) {
    try {
        const monthly_hires = await findMonthlyHires(req.user.company_id)
        return res.status(200).json(monthly_hires)
    } catch (err) {
        return next(err)
    }
}

export async function getMonthlyDepartures(req, res, next) {
    try {
        const monthly_departures = await findMonthlyDeparture(req.user.company_id)
        return res.status(200).json(monthly_departures)
    } catch (err) {
        return next(err)
    }
}

export async function getMonthlyLeaves(req, res, next) {
    try {
        const monthly_leaves = await findMonthlyLeaves(req.user.company_id)
        return res.status(200).json(monthly_leaves)
    } catch (err) {
        return next(err)
    }
}

export async function getStatus(req, res, next) {
    try {
        const status = await findStatus(req.user.company_id)
        return res.status(200).json(status)
    } catch (err) {
        return next(err)
    }
}

export async function getAvgSalary(req, res, next) {
    try {
        const avg_salary = await findAvgSalary(req.user.company_id)
        return res.status(200).json(avg_salary)
    } catch (err) {
        return next(err)
    }
}

export async function getDepartmentsEmployees(req, res, next) {
    try {
        const departments = await findDepartmentEmployees(req.user.company_id)
        return res.status(200).json(departments)
    } catch (err) {
        return next(err)
    }
}