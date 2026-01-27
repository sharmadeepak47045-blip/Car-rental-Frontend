import { useState, useEffect, useRef, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import car_logo from "../assets/car_logo.svg";
import avtar_logo from "../assets/avtar_logo.jpg";
import { AuthContext } from "../context/AuthContext";

export default function Header() {
  const [navOpen, setNavOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [user, setUser] = useState(null); 
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const { user: contextUser, logout } = useContext(AuthContext); 
  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  useEffect(() => {
    if (contextUser) {
      setUser(contextUser);
    } else {
      setUser(null);
    }
  }, [contextUser]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout(); //  clears context + localStorage
    setUser(null);
    setDropdownOpen(false);
    navigate("/");
  };

  const goToSection = (id) => {
    setNavOpen(false);

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-gray-100 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center">

        {/* Logo */}
        <button onClick={() => goToSection("home")} className="mr-auto">
          <img src={car_logo} alt="Car Rental Logo" className="h-12" />
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-12 text-lg font-semibold">
          <button onClick={() => goToSection("home")}>Home</button>
          <button onClick={() => goToSection("cars")}>Cars</button>
          <button onClick={() => goToSection("experience")}>Experience</button>

          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
            <input
              type="text"
              placeholder="Search cars..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-72 pl-14 pr-5 py-3 border rounded-full focus:outline-none"
            />
          </div>
        </nav>

        {/* Profile / Login */}
        <div className="hidden md:flex ml-auto relative">
          {user ? (
            <div ref={dropdownRef} className="relative">
              <img
                src={user?.profileImage || avtar_logo} // ✅ FIXED
                alt="Profile"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="w-10 h-10 rounded-full object-cover cursor-pointer border hover:ring-2 hover:ring-indigo-500"
              />

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-white border rounded-lg shadow">
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-100"
                    onClick={() => {
                      navigate("/profile");
                      setDropdownOpen(false);
                    }}
                  >
                    Profile
                  </button>
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-100"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              state={{ background: location }}
              className="px-6 py-3 text-lg font-semibold text-white bg-indigo-600 rounded-xl"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setNavOpen(!navOpen)}
          className="md:hidden ml-auto text-3xl"
        >
          {navOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {navOpen && (
        <div className="md:hidden bg-white border-t">
          <nav className="flex flex-col gap-4 p-6 text-lg font-medium">
            <button onClick={() => goToSection("home")}>Home</button>
            <button onClick={() => goToSection("cars")}>Cars</button>
            <button onClick={() => goToSection("experience")}>Experience</button>

            {user ? (
              <div className="mt-4 flex flex-col gap-2">
                <button
                  onClick={() => {
                    navigate("/profile");
                    setNavOpen(false);
                  }}
                  className="px-4 py-2 bg-gray-100 rounded text-left"
                >
                  Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-gray-100 rounded text-left"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                onClick={() => setNavOpen(false)}
                className="mt-4 bg-indigo-600 text-white py-3 rounded-xl text-center font-semibold"
              >
                Login
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
