import car_logo from "../../assets/car_logo.svg";

const Navbar = () => {
  return (
    <header className="w-full h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      
      {/* Left: Logo + Brand */}
      <div className="flex items-center gap-2">
        <img
          src={car_logo}
          alt="CarRental Logo"
          className="h-8 w-auto object-contain"
        />
        
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-500">
          Welcome, <span className="font-medium text-gray-700">deepak</span>
        </span>
      </div>

    </header>
  );
};

export default Navbar;
