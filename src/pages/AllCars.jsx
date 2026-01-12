import { FiSearch, FiArrowLeft } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export default function AllCars() {
  const navigate = useNavigate();

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gray-50 py-20 text-center relative">
        
        {/* BACK BUTTON */}
        <button
          onClick={() => navigate(-1)}
          className="absolute left-6 top-6 flex items-center gap-2
          bg-white px-4 py-2 rounded-full shadow hover:bg-gray-100"
        >
          <FiArrowLeft />
          Back
        </button>

        <h1 className="text-4xl font-bold mb-3">Available Cars</h1>
        <p className="text-gray-600 mb-8">
          Browse our selection of premium vehicles available for your next adventure
        </p>

        <div className="max-w-xl mx-auto relative">
          <FiSearch className="absolute left-4 top-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by make, model, or features"
            className="w-full pl-12 pr-4 py-3 rounded-full shadow border outline-none"
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        {/* dynamic cards*/}
      </section>
    </>
  );
}
