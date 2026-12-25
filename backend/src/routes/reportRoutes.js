import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import validateReportDate from "../middleware/validateReportDate.js";

import dailyReportController from "../controllers/dailyReportController.js";
import mtdReportController from "../controllers/mtdReportController.js";
import monthlyReportController from "../controllers/monthlyReportController.js";

const router = express.Router();

// Apply middleware to all report routes
router.use(authMiddleware);
router.use(validateReportDate);

router.get("/daily", dailyReportController);

router.get("/mtd", mtdReportController);

router.get("/monthly", monthlyReportController);

export default router;
