import { Router } from "express";
import AuthController from "../controllers/auth.controller.js";

const router=Router();

router.get("/google",AuthController.googleLogin);
router.get("/google/callback",AuthController.googleLoginCallback);


export default router;