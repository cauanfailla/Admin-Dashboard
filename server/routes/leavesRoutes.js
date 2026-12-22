import { Router } from "express";
import { addLeave, getLeavesByEmployee, getLatestLeaves  } from "../controllers/leaveControllers.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router()
router.post('/', authMiddleware, addLeave)
router.get('/', authMiddleware, getLeavesByEmployee)
router.get("/latest", authMiddleware, getLatestLeaves);
export default router
