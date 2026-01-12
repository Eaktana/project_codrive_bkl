import { MapPin, Truck, Banknote } from "lucide-react";

export function AcceptJobContent({ job, onConfirm, onCancel, loading }) {
  return (
    <div className="space-y-6">
      <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
            <Truck size={18} />
          </div>
          <span className="font-bold text-lg text-slate-800 truncate">{job?.snNumber}</span>
        </div>

        <div className="grid grid-cols-1 gap-3 pt-3 border-t border-slate-200">
          <div className="flex items-center gap-2 text-slate-600">
            <MapPin size={16} className="text-red-500 shrink-0" />
            <span className="text-sm font-medium truncate">
              {job?.deliveryOrders?.[0]?.customer?.customerArea || "ไม่ระบุพื้นที่"}
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <Banknote size={16} className="text-emerald-500 shrink-0" />
            <span className="text-sm font-medium">ค่าเที่ยว: {job?.jobPrice?.toLocaleString()} บาท</span>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button 
          onClick={onCancel}
          className="flex-1 py-4 px-6 bg-slate-100 text-slate-600 font-bold rounded-xl active:scale-95 transition-all"
        >
          ยกเลิก
        </button>
        <button 
          disabled={loading}
          onClick={() => onConfirm(job.snId)}
          className="flex-1 py-4 px-6 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-200 flex items-center justify-center gap-2 active:scale-95 transition-all disabled:opacity-50"
        >
          {loading ? "กำลังบันทึก..." : "ยืนยันรับงาน"}
        </button>
      </div>
    </div>
  );
}