import { motion } from "framer-motion";
import { TrendingUp, Truck } from "lucide-react";

// ลบ StatCardProps ออก และรับ props ตามปกติ
export const StatCard = ({ title, value, iconType = "jobs" }) => {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 flex-1"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-slate-500 text-sm font-medium uppercase tracking-wider">
          {title}
        </h3>
        <div
          className={`p-2 rounded-full ${
            iconType === "jobs" ? "bg-blue-100 text-blue-600" : "bg-green-100 text-green-600"
          }`}
        >
          {iconType === "jobs" ? <TrendingUp size={20} /> : <Truck size={20} />}
        </div>
      </div>
      <p className="text-4xl font-bold text-slate-800">{value}</p>
    </motion.div>
  );
};