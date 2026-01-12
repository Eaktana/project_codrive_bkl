import { useEffect, useState, useCallback } from "react";
import api from "../../api/axios";
import { useAuth } from "../../hooks/useAuth";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package,
  MapPin,
  Phone,
  Calendar,
  ChevronRight,
  Clock,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function MyJob() {
  const { user } = useAuth();
  // ตัด <MyJobDetail[]> ออกให้เหลือแค่ useState([])
  const [myJobs, setMyJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyJobs = useCallback(async () => {
    if (!user?.userId) return;
    setLoading(true);
    try {
      const res = await api.get(`/jobs/my-job/${user.userId}`);
      setMyJobs(res.data.data);
    } catch (error) {
      console.error("Error fetching my jobs:", error);
    } finally {
      setLoading(false);
    }
  }, [user?.userId]);

  useEffect(() => {
    fetchMyJobs();

    // จัดการเรื่อง Scroll
    document.body.style.overflow = "unset";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [fetchMyJobs]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full"
        />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 p-4 pb-24 md:p-8">
      <div className="max-w-3xl mx-auto">
        <header className="mb-6 flex items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">งานของฉัน</h1>
            <p className="text-sm text-slate-500">ติดตามสถานะงานที่คุณรับแล้ว</p>
          </div>
        </header>

        <div className="space-y-4">
          <AnimatePresence>
            {myJobs.length > 0 ? (
              myJobs.map((job, index) => (
                <MyJobCard key={job.snId} job={job} index={index} />
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300"
              >
                <Package size={48} className="mx-auto text-slate-300 mb-4" />
                <p className="text-slate-500">คุณยังไม่มีงานที่รับไว้ในขณะนี้</p>
                <Link to="/JobsBoard" className="text-blue-600 font-bold mt-2 inline-block">
                  ไปที่กระดานงาน
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}

// --- Component ย่อย: MyJobCard (ตัด Type Annotation ออก) ---
function MyJobCard({ job, index }) {
  const customer = job.deliveryOrders?.[0]?.customer;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow"
    >
      <div className="p-6">
        <div className="flex justify-between items-start gap-4 mb-5">
          <div className="min-w-0">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
              Shipping Note
            </p>
            <h3 className="font-black text-slate-800 text-xl leading-none break-words">
              {job.snNumber}
            </h3>
          </div>
          <span className="shrink-0 text-[11px] font-bold text-blue-700 bg-blue-50 px-3 py-1.5 rounded-xl border border-blue-100 uppercase">
            {job.currentStatus}
          </span>
        </div>

        <div className="space-y-5">
          <div className="flex items-start gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100/50">
            <div className="p-2.5 bg-white rounded-xl shadow-sm shrink-0 border border-slate-100">
              <MapPin size={20} className="text-rose-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-slate-800 text-base leading-snug mb-1.5 break-words">
                {customer?.customerName}
              </p>
              <p className="text-xs text-slate-500 leading-relaxed break-words">
                {customer?.customerAddress}
              </p>
            </div>
          </div>

          <div className="pt-2">
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-amber-100 text-amber-700 text-[10px] font-extrabold px-3 py-1 rounded-lg uppercase tracking-wide flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                {job.truckType}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1 p-3 bg-white border border-slate-100 rounded-xl">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Calendar size={12} />
                  <span className="text-[9px] font-bold uppercase tracking-tighter">วันที่สร้าง</span>
                </div>
                <span className="text-[11px] font-bold text-slate-700">
                  {new Date(job.createdAt).toLocaleDateString("th-TH")}
                </span>
              </div>
              
              <div className="flex flex-col gap-1 p-3 bg-white border border-slate-100 rounded-xl">
                <div className="flex items-center gap-1.5 text-blue-400">
                  <Clock size={12} />
                  <span className="text-[9px] font-bold uppercase tracking-tighter">รับงานเมื่อ</span>
                </div>
                <span className="text-[11px] font-bold text-blue-700">
                  {new Date(job.acceptedAt || job.updatedAt).toLocaleTimeString("th-TH", { 
                    hour: "2-digit", 
                    minute: "2-digit" 
                  })}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          {customer?.customerPhone && (
            <a
              href={`tel:${customer.customerPhone}`}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-emerald-500 text-white rounded-2xl font-bold text-sm hover:bg-emerald-600 transition-all active:scale-95 shadow-lg shadow-emerald-100"
            >
              <Phone size={18} />
              โทรออก
            </a>
          )}

          <button className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-slate-900 text-white rounded-2xl font-bold text-sm hover:bg-black transition-all active:scale-95 shadow-lg shadow-slate-200">
            ดูรายละเอียด
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}