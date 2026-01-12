import { motion } from "framer-motion";
import { Calendar, MapPin, Truck, Package } from "lucide-react";

export const JobCard = ({ job, onSelect }) => {
  const customer = job.deliveryOrders?.[0]?.customer;

  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="bg-white rounded-2xl p-5 shadow-md border border-slate-100 overflow-hidden relative"
    >
      <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-500"></div>
      <div className="pl-3">
        <div className="flex justify-between items-start mb-4">
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-bold text-slate-800 truncate">{job.snNumber}</h3>
            <p className="text-slate-500 text-sm truncate">{customer?.customerName || "-"}</p>
          </div>
          <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">{job.currentStatus}</span>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm text-slate-600 mb-4">
          <div className="flex items-center gap-2"><MapPin size={16} /><span className="truncate">{customer?.customerArea || "-"}</span></div>
          <div className="flex items-center gap-2"><Calendar size={16} /><span>{new Date(job.createdAt).toLocaleDateString("th-TH")}</span></div>
          <div className="flex items-center gap-2"><Truck size={16} /><span>{job.truckType}</span></div>
          <div className="flex items-center gap-2"><Package size={16} /><span>{job.deliveryOrders?.length} DOs</span></div>
        </div>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
          <p className="text-2xl font-bold text-orange-500">฿{job.jobPrice?.toLocaleString()}</p>
          <button onClick={() => onSelect(job)} className="bg-blue-600 text-white font-bold py-2.5 px-6 rounded-xl shadow-md">รับงานนี้</button>
        </div>
      </div>
    </motion.div>
  );
};