import { Link, useNavigate } from "react-router-dom";
import { Bell, User, LogOut } from "lucide-react";
import { useAuth } from "../hooks/useAuth.js"; // ตรวจสอบนามสกุล .js

export function NavBar() {
  const { user, logout } = useAuth(); 
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm("คุณต้องการออกจากระบบใช่หรือไม่?")) {
      logout();
      navigate("/login");
    }
  };

  return (
    <nav className="hidden md:block bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center">
          <Link to="/" className="text-xl font-black text-blue-600 tracking-tighter">
            BKL LOGISTICS
          </Link>
        </div>

        {/* Right Section: User Info & Actions */}
        <div className="flex items-center gap-6">
          <button className="text-slate-500 hover:text-blue-600 transition-colors p-2 hover:bg-slate-50 rounded-full">
            <Bell size={20} />
          </button>

          {/* User Display */}
          <div className="flex items-center gap-3 border-l pl-6 border-slate-200">
            <div className="text-right">
              <p className="text-sm font-bold text-slate-800 leading-none mb-1">
                {user?.fullName || user?.username}
              </p>
              <p className="text-[10px] font-medium text-blue-600 uppercase tracking-widest">
                {user?.role}
              </p>
            </div>
            <div className="bg-slate-100 p-2 rounded-full text-slate-600">
              <User size={20} />
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm font-bold text-red-500 hover:text-red-700 transition-colors ml-2"
          >
            <LogOut size={18} />
            <span>ออกจากระบบ</span>
          </button>
        </div>
      </div>
    </nav>
  );
}