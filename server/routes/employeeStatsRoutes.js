import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { getMonthlyHires, getMonthlyDepartures, getMonthlyLeaves, getStatus, getAvgSalary, getDepartmentsEmployees } from "../controllers/employeeStatsControllers.js";
const router = Router()

router.get('/monthly-hires', authMiddleware, getMonthlyHires)
router.get('/monthly-departures', authMiddleware, getMonthlyDepartures)
router.get('/monthly-leaves', authMiddleware, getMonthlyLeaves)
router.get('/status', authMiddleware, getStatus)
router.get('/avg-salary', authMiddleware, getAvgSalary)
router.get('/department-employee', authMiddleware, getDepartmentsEmployees)
export default router