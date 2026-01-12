import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./hooks/useAuth.js";
import { LoginPage } from "./pages/login/Login.jsx";
import { RegisterPage } from "./pages/register/RegisterPage.jsx";
import AdminCreateSn from "./pages/admin/AdminCreateSn.jsx";
import JobsBoard from "./pages/driver/JobsBoard.jsx";
import MyJob from "./pages/myjob/MyJob.jsx";
import { NavBar } from "./components/NavBar.jsx";
import { BottomNav } from "./components/BottomNav.jsx";

function App() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const hideNavPaths = ["/login", "/register"];
  const shouldHideNav = hideNavPaths.includes(location.pathname);

  return (
    <>
      {isAuthenticated && !shouldHideNav && <NavBar />}
      <div className={isAuthenticated && !shouldHideNav ? "pb-20 md:pb-0" : ""}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/JobsBoard" element={isAuthenticated ? <JobsBoard /> : <Navigate to="/login" replace />} />
          <Route path="/MyJob" element={isAuthenticated ? <MyJob /> : <Navigate to="/login" replace />} />
          <Route path="/CreateJob" element={isAuthenticated ? <AdminCreateSn /> : <Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
      {isAuthenticated && !shouldHideNav && <BottomNav />}
    </>
  );
}
export default App;