import { Outlet } from "react-router-dom";
import Navbar from "../pages/owner/Navbar";
import Sidebar from "../pages/owner/Sidebar";

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar />
      </div>

      {/* Sidebar */}
      <div className="fixed top-16 left-0 h-[calc(100vh-4rem)]">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="ml-[260px] mt-16 p-6">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
