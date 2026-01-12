import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "../config/prisma.js"; // ปรับ path ให้ตรงกับโครงสร้างใหม่

export const login = async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await prisma.user.findUnique({
      where: { username },
      include: {
        admin: true,
        driver: true,
        checker: true
      }
    });

    if (!user || !user.password) {
      return res.status(401).json({
        success: false,
        message: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง"
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ 
        success: false, 
        message: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง"
      });
    }

    const payload = {
      userId: user.userId,
      username: user.username,
      role: user.role
    };

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error("JWT_SECRET is missing in .env");
    }

    const token = jwt.sign(payload, secret, { expiresIn: "7d" });

    return res.status(200).json({
      success: true,
      message: "เข้าสู่ระบบสำเร็จ",
      token,
      user: {
        userId: user.userId,
        username: user.username,
        role: user.role,
        fullName: user.admin?.fullName || user.driver?.fullName || user.checker?.fullName 
      },
    });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({ 
      success: false, 
      message: "เกิดข้อผิดพลาดที่ระบบหลังบ้าน" 
    });
  }
};

export const logout = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      message: "ออกจากระบบสำเร็จ",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "เกิดข้อผิดพลาดในการออกจากระบบ",
    });
  }
}; 

export const registerDriver = async (req, res) => {
  const { username, password, fullName, phone, lineId } = req.body;
  try {
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ username }, { lineId }],
      },
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "ชื่อผู้ใช้หรือ Line ID นี้ถูกใช้งานแล้ว",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        username,
        password: hashedPassword,
        lineId,
        role: "DRIVER", // ใช้ string literal แทน Role enum
        driver: {
          create: {
            fullName,
            phone,
            status: "UNAVAILABLE",
          },
        },
      },
    });

    return res.status(201).json({
      success: true,
      message: "ลงทะเบียนสำเร็จ",
      data: { userId: newUser.userId, username: newUser.username },
    });
  } catch (error) {
    console.error("ลงทะเบียน error:", error);
    return res.status(500).json({
      success: false,
      message: "ไม่สามารถลงทะเบียนได้",
    });
  }
};