import { X } from "lucide-react";
import { motion } from "framer-motion";

export const FilterBar = ({ onFilterChange, onClear }) => {
  // ตัด ChangeEvent และ keyof ออก
  const handleChange = (e, field) => {
    onFilterChange({ [field]: e.target.value });
  };

  const selectClass =
    "bg-white border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 shadow-sm transition-colors duration-200";

  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 mb-6">
      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
          <select onChange={(e) => handleChange(e, "truckType")} className={selectClass}>
            <option value="">🚛 ประเภทรถทั้งหมด</option>
            <option value="4W">รถ 4 ล้อ</option>
            <option value="6W">รถ 6 ล้อ</option>
            <option value="10W">รถ 10 ล้อ</option>
          </select>

          <select onChange={(e) => handleChange(e, "area")} className={selectClass}>
            <option value="">📍 พื้นที่ทั้งหมด</option>
            <option value="BKK">กรุงเทพฯ</option>
            <option value="East">ภาคตะวันออก</option>
            <option value="North">ภาคเหนือ</option>
          </select>

          <select onChange={(e) => handleChange(e, "time")} className={selectClass}>
            <option value="">🕒 เวลาทั้งหมด</option>
            <option value="Morning">เช้า</option>
            <option value="Afternoon">บ่าย</option>
          </select>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClear}
          className="flex items-center justify-center gap-2 px-4 py-2.5 text-red-600 bg-red-50 hover:bg-red-100 border border-red-100 rounded-lg font-medium text-sm transition-colors duration-200 w-full md:w-auto"
        >
          <X size={16} />
          ล้างตัวกรอง
        </motion.button>
      </div>
    </div>
  );
};