import express from "express";
import { logs, userlogs } from "../controller/adminController.js";
import { authenticateTokenAdmin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/logs/errors", authenticateTokenAdmin, logs);
router.get("/logs/users", authenticateTokenAdmin, userlogs);

export default router;
