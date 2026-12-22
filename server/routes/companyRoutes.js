import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { partialUpdateCompany, getCompany } from "../controllers/companyControllers.js";

const router = Router()
router.get('/', authMiddleware, getCompany)
router.patch('/', authMiddleware, partialUpdateCompany)
export default router