import { motion } from "framer-motion";

export const JobTable = ({ jobs, onSelect }) => {
  // ตัด i: number ออก เหลือแค่ i
  const rowVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
      },
    }),
  };

  const thClass =
    "py-4 px-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider bg-slate-50 first:rounded-tl-2xl last:rounded-tr-2xl border-b border-slate-200";
  const tdClass = "py-4 px-4 text-sm text-slate-700 border-b border-slate-100";

  return (
    <div className="overflow-x-auto bg-white rounded-2xl shadow-sm border border-slate-100">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th className={thClass}>SN Number</th>
            <th className={thClass}>ลูกค้า</th>
            <th className={thClass}>พื้นที่</th>
            <th className={thClass}>วันที่</th>
            <th className={thClass}>ประเภทรถ</th>
            <th className={thClass}>ราคา</th>
            <th className={thClass}>สถานะ</th>
            <th className={thClass}>จัดการ</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job, i) => {
            const customer = job.deliveryOrders?.[0]?.customer;
            return (
              <motion.tr
                key={job.snId}
                variants={rowVariants}
                initial="hidden"
                animate="visible"
                custom={i}
                className="hover:bg-blue-50/50 transition-colors duration-200"
              >
                <td className={`${tdClass} font-medium text-blue-600`}>{job.snNumber}</td>
                <td className={tdClass}>{customer?.customerName || "-"}</td>
                <td className={tdClass}>{customer?.customerArea || "-"}</td>
                <td className={tdClass}>{new Date(job.createdAt).toLocaleDateString("th-TH")}</td>
                <td className={tdClass}>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                    {job.truckType}
                  </span>
                </td>
                <td className={`${tdClass} font-bold text-orange-500`}>฿{job.jobPrice?.toLocaleString()}</td>
                <td className={tdClass}>
                   <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {job.currentStatus}
                  </span>
                </td>
                <td className={tdClass}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onSelect(job)}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2 px-4 rounded-lg shadow-sm transition-colors"
                  >
                    รับงาน
                  </motion.button>
                </td>
              </motion.tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};