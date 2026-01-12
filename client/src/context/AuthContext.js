// src/context/AuthContext.js
import { createContext } from "react";

// สร้าง Context และส่งออก (ตัด Generic <AuthContextType | undefined> ออก)
export const AuthContext = createContext(undefined);