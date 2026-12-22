import { Router } from "express";
import { getUser, partialUpdateUser } from "../controllers/userControllers.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
const router = Router()
router.get('/', authMiddleware, getUser)
router.patch('/', authMiddleware, partialUpdateUser)
export default router