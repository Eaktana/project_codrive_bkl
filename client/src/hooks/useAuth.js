// src/hooks/useAuth.js
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.js"; // ตรวจสอบนามสกุลไฟล์ให้ถูกต้อง

export const useAuth = () => {
  const context = useContext(AuthContext);
  
  // ตรวจสอบว่ามีการใช้ useAuth ภายใต้ AuthProvider หรือไม่
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  
  return context;
};