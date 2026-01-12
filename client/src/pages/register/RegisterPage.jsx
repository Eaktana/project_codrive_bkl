import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../api/axios";
import axios from "axios";

export function RegisterPage() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    fullName: "",
    phone: "",
    lineId: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // ตัด Type React.ChangeEvent<HTMLInputElement> ออก
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ตัด Type React.FormEvent ออก
  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      return setError("รหัสผ่านไม่ตรงกัน");
    }

    setLoading(true);
    try {
      // ส่งข้อมูลให้ครบตามที่ Backend ต้องการ
      const res = await api.post("/auth/register", {
        username: formData.username,
        password: formData.password,
        fullName: formData.fullName,
        phone: formData.phone,
        lineId: formData.lineId,
      });

      if (res.data.success) {
        alert("ลงทะเบียนสำเร็จ");
        navigate("/login");
      }
    } catch (err) {
      // ตัด Type unknown ออก และใช้การเช็ค error แบบ JS ปกติ
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || "เกิดข้อผิดพลาดในการลงทะเบียน");
      } else {
        setError("เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">ลงทะเบียนคนขับรถ</h2>

        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">ชื่อ-นามสกุล</label>
            <input type="text" name="fullName" required className="w-full px-3 py-2 border rounded-md" value={formData.fullName} onChange={handleChange} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">เบอร์โทรศัพท์</label>
            <input type="text" name="phone" required className="w-full px-3 py-2 border rounded-md" value={formData.phone} onChange={handleChange} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Line ID</label>
            <input type="text" name="lineId" required className="w-full px-3 py-2 border rounded-md" value={formData.lineId} onChange={handleChange} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">ชื่อผู้ใช้งาน (Username)</label>
            <input type="text" name="username" required className="w-full px-3 py-2 border rounded-md" value={formData.username} onChange={handleChange} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">รหัสผ่าน</label>
            <input type="password" name="password" required className="w-full px-3 py-2 border rounded-md" value={formData.password} onChange={handleChange} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">ยืนยันรหัสผ่าน</label>
            <input type="password" name="confirmPassword" required className="w-full px-3 py-2 border rounded-md" value={formData.confirmPassword} onChange={handleChange} />
          </div>

          <button 
            type="submit" 
            disabled={loading} 
            className={`w-full py-2 rounded-md text-white font-semibold ${loading ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"}`}
          >
            {loading ? "กำลังบันทึกข้อมูล..." : "ลงทะเบียน"}
          </button>
        </form>

        <div className="mt-4 text-center">
          <Link to="/login" className="text-blue-600 text-sm hover:underline">มีบัญชีอยู่แล้ว? เข้าสู่ระบบ</Link>
        </div>
      </div>
    </div>
  );
}