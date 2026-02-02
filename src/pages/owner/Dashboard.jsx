import {
  FaCar,
  FaClipboardList,
  FaExclamationTriangle,
  FaCheckCircle,
} from "react-icons/fa";

/* =======================
   Reusable Stat Card
======================= */
const StatCard = ({ title, value, icon }) => {
  return (
    <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-5 py-4 shadow-sm">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h3 className="mt-1 text-2xl font-semibold text-gray-800">
          {value}
        </h3>
      </div>

      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-xl text-blue-600">
        {icon}
      </div>
    </div>
  );
};

/* =======================
   Admin Dashboard
======================= */
const AdminDashboard = () => {
  return (
    <div className="bg-gray-50">

      {/* ===== Page Header ===== */}
      <div className="px-6 pt-6 pb-4">
        <h1 className="text-3xl font-semibold text-gray-800">
          Admin Dashboard
        </h1>
        <p className="mt-1 max-w-2xl text-gray-500">
          Monitor overall platform performance including total cars,
          bookings, revenue, and recent activities
        </p>
      </div>

      {/* ===== Stats Cards ===== */}
      <div className="grid grid-cols-1 gap-4 px-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Cars" value="0" icon={<FaCar />} />
        <StatCard title="Total Bookings" value="0" icon={<FaClipboardList />} />
        <StatCard title="Pending" value="0" icon={<FaExclamationTriangle />} />
        <StatCard title="Confirmed" value="0" icon={<FaCheckCircle />} />
      </div>

      {/* ===== Bottom Section ===== */}
      <div className="mt-6 grid grid-cols-1 gap-4 px-6 pb-6 lg:grid-cols-3">

        {/* Recent Bookings */}
        <div className="lg:col-span-2 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800">
            Recent Bookings
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Latest customer bookings
          </p>
        </div>

        {/* Monthly Revenue */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800">
            Monthly Revenue
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Revenue for current month
          </p>

          <h3 className="mt-4 text-3xl font-semibold text-blue-600">
            $0
          </h3>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
