import { useState } from "react";
import api from "../../api/axios";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../../hooks/useAuth";

export function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  // ตัด Type React.FormEvent ออกจากพารามิเตอร์ e
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      // ตัด Generic Type <LoginRes> ออกจากการเรียกใช้ api.post
      const res = await api.post("/auth/login", {
        username,
        password,
      });
      
      if (res.data.success) {
        login(res.data.token, res.data.user);

        const role = res.data.user.role;
        // จัดการเรื่องการเปลี่ยนหน้า (Routing) ตาม Role ของผู้ใช้
        if (role === "ADMIN") {
          navigate("/admin/home");
        } else if (role === "DRIVER") {
          navigate("/JobsBoard");
        } else {
          navigate("/checker/scan");
        }
      }
    } catch (err) {
      // ตัด Type unknown ออก และใช้การเช็ค error แบบ JavaScript ปกติ
      if (axios.isAxiosError(err)) {
        const serverMessage = err.response?.data?.message;
        setError(serverMessage || "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
      } else {
        setError("เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ");
      }
      console.error("Login Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-slate-800 mb-2">
            ยินดีต้อนรับ
          </h1>
          <p className="text-slate-500">กรุณาเข้าสู่ระบบเพื่อใช้งาน</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm rounded-r-lg animate-pulse">
            <span className="font-bold">ข้อผิดพลาด:</span> {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              ชื่อผู้ใช้งาน
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="กรอกชื่อผู้ใช้งานของคุณ"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 transition-all outline-none bg-slate-50"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              รหัสผ่าน
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 transition-all outline-none bg-slate-50"
            />
          </div>

          <div className="flex items-center justify-end text-sm">
            <span className="text-slate-500 mr-1">ยังไม่มีบัญชีใช่หรือไม่?</span>
            <Link to="/register" className="text-blue-600 hover:text-blue-800 font-bold transition-colors">
              ลงทะเบียน
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3.5 px-4 rounded-xl text-white font-bold text-lg shadow-lg shadow-blue-200 transition-all active:scale-[0.98] ${
              loading
                ? "bg-slate-400 cursor-not-allowed"
                : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
            }`}
          >
            {loading ? "กำลังตรวจสอบ..." : "เข้าสู่ระบบ"}
          </button>
        </form>
      </div>

      <p className="mt-8 text-slate-400 text-sm">
        © 2026 ระบบจัดการงานขนส่ง (BKL Project)
      </p>
    </div>
  );
}