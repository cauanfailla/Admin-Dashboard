import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { addEmployee, getAllEmployees, getEmployee, partialUpdateEmployee, deleteEmployee } from "../controllers/employeeControllers.js";
const router = Router()

router.post('/', authMiddleware, addEmployee)
router.get('/', authMiddleware, getAllEmployees)
router.get('/:id', authMiddleware, getEmployee)
router.patch('/:id', authMiddleware, partialUpdateEmployee)
router.delete('/:id', authMiddleware, deleteEmployee)
export default router