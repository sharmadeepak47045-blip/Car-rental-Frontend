import {
  FaThLarge,
  FaPlusSquare,
  FaCar,
  FaClipboardList,
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import avtar_logo from "../../assets/avtar_logo.jpg";

const Sidebar = () => {
  const location = useLocation();

  const links = [
    { name: "Dashboard", icon: <FaThLarge />, path: "/admin/dashboard" },
    { name: "Add Car", icon: <FaPlusSquare />, path: "/admin/cars" },
    { name: "Manage Cars", icon: <FaCar />, path: "/admin/manage-cars" },
    { name: "Manage Bookings", icon: <FaClipboardList />, path: "/admin/bookings" },
  ];

  return (
    <aside className="w-[260px] h-full bg-white border-r border-gray-200 px-5 py-6">
      {/* Profile */}
      <div className="flex flex-col items-center mb-10">
        <img
          src={avtar_logo}
          alt="profile"
          className="w-20 h-20 rounded-full object-cover border"
        />
        <h3 className="mt-3 text-sm font-medium text-gray-700">Deepak</h3>
      </div>

      {/* Navigation */}
      <ul className="space-y-2 text-sm">
        {links.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium ${
                  isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {link.icon}
                <span>{link.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
};

export default Sidebar;
