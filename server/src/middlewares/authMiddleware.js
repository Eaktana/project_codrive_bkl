// src/middlewares/authMiddleware.js
import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1];
    const secret = process.env.JWT_SECRET;

    // ตรวจสอบว่ามี Header Authorization หรือไม่
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ success: false, message: "กรุณาเข้าสู่ระบบก่อนดำเนินการ" });
    }

    // ตรวจสอบความถูกต้องของ Token
    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: "รูปแบบ Token ไม่ถูกต้อง" });
    }

    if (!secret) {
      throw new Error("JWT_SECRET is missing in .env file");
    }

    // ทำการ Verify Token (ตัดการทำ Type Assertion ออก)
    const decoded = jwt.verify(token, secret);

    // เก็บข้อมูล user ลงใน request เพื่อให้ controller อื่นใช้งานต่อได้
    req.user = decoded;
    next();
  } catch (error) {
    const message =
      error.name === "TokenExpiredError"
        ? "Token หมดอายุ กรุณาเข้าสู่ระบบใหม่"
        : "Token ไม่ถูกต้อง";

    return res.status(403).json({
      success: false,
      message: message,
    });
  }
};