import { Router } from "express";
import loginController from "../controllers/loginController.js";
import logoutController from "../controllers/logoutContoller.js";
import registerController from "../controllers/registerController.js";
import getCurrentUser from "../controllers/currentUserController.js";
import auth from "../middleware/authMiddleware.js";

const router = Router();
router.post("/login", loginController);
router.post("/logout", logoutController);
router.post("/register", registerController);
router.get("/currentUser", auth, getCurrentUser);

export default router;
