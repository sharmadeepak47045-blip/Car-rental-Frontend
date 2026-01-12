import banner_car from "../../assets/images/banner_car.png";

export default function CarBanner() {
  return (
    <div className="mt-12 mx-auto max-w-7xl px-4 bg-gradient-to-r from-blue-500 to-blue-300 rounded-lg p-6 flex flex-col md:flex-row items-center shadow-md">
      
      <div className="flex-1 text-white md:pr-6 mb-4 md:mb-0">
        <h2 className="text-2xl md:text-4xl font-bold mb-3">
          Do You Own a Luxury Car?
        </h2>
        <p className="mb-4 text-base md:text-lg">
          Monetize your vehicle effortlessly by listing it on CarRental. We handle insurance, driver verification, and secure payments — so you can earn passive income stress-free.
        </p>
        <button className="bg-white text-blue-500 font-semibold px-6 py-2 rounded shadow hover:bg-gray-100 transition text-base md:text-lg">
          List your car
        </button>
      </div>

      <div className="flex-1 flex justify-center md:justify-end">
        <img src={banner_car} alt="Luxury Car" className="w-3/4 max-w-xs md:max-w-md" />
      </div>

    </div>
  );
}
