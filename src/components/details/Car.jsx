import cars from "../../assets/data";
import { FiUsers, FiMapPin, FiArrowRight } from "react-icons/fi";
import { FaCarAlt } from "react-icons/fa";
import { BsFuelPump } from "react-icons/bs";
import { Link } from "react-router-dom";

export default function Car() {
  return (
    <section className="py-24 bg-white">
      
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-semibold">
          Featured Vehicles
        </h2>
        <p className="text-xl text-gray-500 mt-4 max-w-3xl mx-auto">
          Explore our selection of premium vehicles available for your next adventure.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14 px-6">
        {cars.map((car) => (
          <div
            key={car.id}
            className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition"
          >
            <div className="relative">
              <img
                src={car.image}
                alt={car.name}
                className="h-72 w-full object-cover"
              />

              <span className="absolute top-5 left-5 bg-blue-600 text-white px-4 py-2 rounded-full">
                Available Now
              </span>

              <span className="absolute bottom-5 right-5 bg-black text-white px-5 py-3 rounded-xl">
                ${car.price} / day
              </span>
            </div>

            <div className="p-8">
              <h3 className="text-2xl font-bold">{car.name}</h3>
              <p className="text-gray-500 text-lg mb-6">{car.type}</p>

              <div className="grid grid-cols-2 gap-5 text-gray-600">
                <p className="flex items-center gap-3">
                  <FiUsers size={20} /> {car.seats}
                </p>
                <p className="flex items-center gap-3">
                  <BsFuelPump size={20} /> {car.fuel}
                </p>
                <p className="flex items-center gap-3">
                  <FaCarAlt size={20} /> {car.gear}
                </p>
                <p className="flex items-center gap-3">
                  <FiMapPin size={20} /> {car.location}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-24 flex justify-center">
        <Link
          to="/car"
          className="bg-white text-black border border-black text-xl font-semibold
          px-16 py-5 rounded shadow-lg flex items-center gap-3 hover:bg-black hover:text-white transition"
        >
          Explore All Cars
          <FiArrowRight size={22} />
        </Link>
      </div>

    </section>
  );
}