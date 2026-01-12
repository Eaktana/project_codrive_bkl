import { useEffect, useState, useMemo } from "react";
import api from "../../api/axios";
import { AnimatePresence, motion } from "framer-motion";
import { StatCard } from "./components/StatCard.jsx";
import { JobCard } from "./components/JobCard.jsx";
import { JobTable } from "./components/JobTable.jsx";
import { FilterBar } from "./components/FilterBar.jsx";
import { AcceptJobContent } from "./components/AcceptJob.jsx";
import { Layers, PackageX, X } from "lucide-react";

export default function JobsBoard() {
  const [jobs, setJobs] = useState([]); //
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [isActiveOpen, setIsActiveOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    truckType: "",
    area: "",
    time: "",
  });

  const handleOpenAccept = (job) => {
    setSelectedJob(job);
    setIsActiveOpen(true);
  };

  const handleConfirmAccept = async (snId) => {
    try {
      const res = await api.patch(`/jobs/accept-job/${snId}`);
      if (res.data.success) {
        alert("🎉 รับงานสำเร็จ!");
        setIsActiveOpen(false);
        fetchJobs();
      }
    } catch (error) {
      console.error("Error detail:", error); // 👈 นำ error มาใช้งาน
      alert("เกิดข้อผิดพลาดในการรับงาน");
    }
  };

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const res = await api.get("/jobs/jobs-board");
      setJobs(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const customer = job.deliveryOrders?.[0]?.customer;
      const matchTruck =
        activeFilters.truckType === "" ||
        job.truckType === activeFilters.truckType;
      const matchArea =
        activeFilters.area === "" ||
        customer?.customerArea === activeFilters.area;
      return matchTruck && matchArea;
    });
  }, [jobs, activeFilters]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full"
        />
      </div>
    );

  return (
    <main className="min-h-screen bg-linear-to-br p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-blue-600 rounded-xl text-white shadow-lg shadow-blue-200">
              <Layers size={28} />
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight">
              BKL LOGISTICS<span className="text-blue-600">.</span>
            </h1>
          </div>
          <div className="flex flex-col md:flex-row gap-4 md:gap-6 mb-8">
            <StatCard
              title="Open Jobs"
              value={filteredJobs.length}
              iconType="jobs"
            />
            <StatCard title="Available Drivers" value="12" iconType="drivers" />
          </div>
        </header>

        <FilterBar
          onFilterChange={(newF) =>
            setActiveFilters((prev) => ({ ...prev, ...newF }))
          }
          onClear={() =>
            setActiveFilters({ truckType: "", area: "", time: "" })
          }
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="block md:hidden space-y-4">
            <AnimatePresence>
              {filteredJobs.map((job) => (
                <JobCard key={job.snId} job={job} onSelect={handleOpenAccept} />
              ))}
            </AnimatePresence>
          </div>
          <div className="hidden md:block">
            <JobTable jobs={filteredJobs} onSelect={handleOpenAccept} />
          </div>
        </motion.div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-300">
            <PackageX size={64} className="mx-auto text-slate-300 mb-4" />
            <p className="text-slate-500 text-lg font-medium">
              ไม่พบงานที่ตรงกับเงื่อนไข
            </p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {isActiveOpen && selectedJob && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              onClick={() => setIsActiveOpen(false)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="fixed bottom-0 left-0 right-0 bg-white z-50 rounded-t-4xl p-6 pb-20 max-w-3xl mx-auto shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-800">
                  ยืนยันการรับงาน
                </h2>
                <button
                  onClick={() => setIsActiveOpen(false)}
                  className="p-2 bg-slate-100 rounded-full"
                >
                  <X size={20} />
                </button>
              </div>
              <AcceptJobContent
                job={selectedJob}
                onConfirm={handleConfirmAccept}
                onCancel={() => setIsActiveOpen(false)}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
