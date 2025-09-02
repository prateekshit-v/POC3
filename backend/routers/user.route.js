import express from "express";
import {
  dashboard,
  getProfile,
  login,
  signup,
} from "../controllers/user.controller.js";
import authmiddleware from "../middleware/middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";

const router = express.Router();


router.get("/dashboard", authmiddleware, authorizeRoles("admin"), dashboard);

router.post("/signup", signup);
router.post("/login", login);
router.get("/profile", authmiddleware, getProfile);

export default router;
