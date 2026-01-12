import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, PlusSquare, History, User, LogOut } from "lucide-react";
import { useAuth } from "../hooks/useAuth.js";

export function BottomNav() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm("คุณต้องการออกจากระบบใช่หรือไม่?")) {
      logout();
      navigate("/login");
    }
  };

  // ตัด Type { isActive: boolean } ออกให้เหลือแค่ JavaScript ปกติ
  const navLinkClass = ({ isActive }) =>
    `flex flex-col items-center justify-center gap-1 transition-all ${
      isActive ? "text-blue-600" : "text-slate-400"
    }`;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around items-center h-16 px-1 z-50 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
      
      <NavLink to={user?.role === "ADMIN" ? "/admin/home" : "/JobsBoard"} className={navLinkClass}>
        <LayoutDashboard size={20} />
        <span className="text-[10px] font-medium">Home</span>
      </NavLink>

      {user?.role === "ADMIN" && (
        <NavLink to="/admin/home" className={navLinkClass}>
          <PlusSquare size={20} />
          <span className="text-[10px] font-medium">New Job</span>
        </NavLink>
      )}

      <NavLink to="/JobsBoard" className={navLinkClass}>
        <History size={20} />
        <span className="text-[10px] font-medium">History</span>
      </NavLink>

      <NavLink to="/MyJob" className={navLinkClass}>
        <User size={20} />
        <span className="text-[10px] font-medium">Profile</span>
      </NavLink>

      <button 
        onClick={handleLogout}
        className="flex flex-col items-center justify-center gap-1 text-red-400 hover:text-red-600 transition-all active:scale-90"
      >
        <LogOut size={20} />
        <span className="text-[10px] font-medium">Logout</span>
      </button>

    </nav>
  );
}