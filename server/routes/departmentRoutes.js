import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { addDepartment, getDepartments, deleteDepartment, partialUpdateDepartment } from "../controllers/departmentControllers.js";

const router = Router()
router.post('/', authMiddleware, addDepartment)
router.get('/', authMiddleware, getDepartments)
router.delete('/:id', authMiddleware, deleteDepartment)
router.patch('/:id', authMiddleware, partialUpdateDepartment)
export default router
