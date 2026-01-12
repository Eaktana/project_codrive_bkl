import { Router } from "express";
import { login, logout, registerDriver } from "../controllers/authController.js"; // ระบุนามสกุล .js

const router = Router();

// กำหนดเส้นทางสำหรับการจัดการสมาชิกและเข้าสู่ระบบ
router.post("/login", login); 
router.post("/logout", logout);
router.post("/register", registerDriver); 

export default router;