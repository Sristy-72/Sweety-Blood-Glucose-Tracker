import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import validateReading from "../middleware/validateReading.js";

import addReadingController from "../controllers/addReadingController.js";
import getReadingsController from "../controllers/getReadingsController.js";
import updateReadingController from "../controllers/updateReadingController.js";
import deleteReadingController from "../controllers/deleteReadingController.js";

const router = express.Router();

// Protect all reading routes

//Every request to the readings module must be authenticated.
router.use(authMiddleware);
router.post("/", validateReading, addReadingController);
router.get("/", getReadingsController);
router.put("/:id", validateReading, updateReadingController);
router.delete("/:id", deleteReadingController);

export default router;
