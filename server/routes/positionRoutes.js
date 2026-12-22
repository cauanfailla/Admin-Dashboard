import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { addPosition, getPositions, deletePositions, partialUpdatePosition } from "../controllers/positionControllers.js";
const router = Router()

router.post('/', authMiddleware, addPosition)
router.get('/', authMiddleware, getPositions)
router.delete('/:id', authMiddleware, deletePositions)
router.patch('/:id', authMiddleware, partialUpdatePosition)
export default router