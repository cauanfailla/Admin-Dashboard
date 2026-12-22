import { Router } from "express";
import authRoutes from "./authRoutes.js"
import userRoutes from "./userRoutes.js"
import employeeRoutes from "./employeeRoutes.js"
import employeeStatsRoutes from "./employeeStatsRoutes.js"
import leavesRoutes from "./leavesRoutes.js"
import positionRoutes from "./positionRoutes.js"
import departmentRoutes from "./departmentRoutes.js"
import companyRoutes from "./companyRoutes.js"
import activityRoutes from "./activityRoutes.js"

const router = Router()
router.use('/auth', authRoutes)
router.use('/user', userRoutes)
router.use('/employee', employeeRoutes)
router.use('/employee/stats', employeeStatsRoutes)
router.use('/leave', leavesRoutes)
router.use('/position', positionRoutes)
router.use('/department', departmentRoutes)
router.use('/company', companyRoutes)
router.use('/activity', activityRoutes)

export default router