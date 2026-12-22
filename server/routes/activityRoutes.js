import { Router } from "express";
import { getActivity } from "../controllers/activityControllers.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
const router = Router()

router.get('/', authMiddleware, getActivity)

export default router