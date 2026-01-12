import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js"; // ระบุนามสกุล .js
import {
  createShippingNote,
  boardShippingNotes,
  acceptShippingNote,
  getMyJob,
} from "../controllers/jobController.js"; // ระบุนามสกุล .js

const router = Router();

// กำหนดเส้นทาง API ตามโครงสร้างเดิม
router.post("/createSn", authMiddleware, createShippingNote);
router.get("/jobs-board", authMiddleware, boardShippingNotes);
router.patch("/accept-job/:id", authMiddleware, acceptShippingNote);
router.get("/my-job/:driverId", authMiddleware, getMyJob);

export default router;