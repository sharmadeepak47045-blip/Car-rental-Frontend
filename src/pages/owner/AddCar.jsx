import { FaCloudUploadAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const AddCar = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    year: "",
    price: "",
    category: "",
    transmission: "",
    fuel: "",
    seats: "",
    location: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    console.log("Car Data 👉", formData);
    navigate("/admin/cars");
  };

  return (
    <div className="p-8 bg-white rounded-lg">
      {/* Header */}
      <h1 className="text-3xl font-semibold">Add New Car</h1>
      <p className="text-gray-500 mt-2 max-w-2xl">
        Fill in details to list a new car for booking.
      </p>

      {/* Upload */}
      <div className="flex items-center gap-4 mt-8">
        <div className="w-24 h-24 border border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-400 cursor-pointer hover:border-blue-500 hover:text-blue-500">
          <FaCloudUploadAlt className="text-2xl" />
          <span className="text-xs mt-1">Upload</span>
        </div>
        <p className="text-gray-600">Upload a picture of your car</p>
      </div>

      {/* Form */}
      <div className="mt-8 space-y-6 max-w-4xl">
        {/* Brand & Model */}
        <div className="grid md:grid-cols-2 gap-6">
          <Input label="Brand" name="brand" placeholder="BMW, Audi..." onChange={handleChange} />
          <Input label="Model" name="model" placeholder="X5, M4..." onChange={handleChange} />
        </div>

        {/* Year / Price / Category */}
        <div className="grid md:grid-cols-3 gap-6">
          <Input label="Year" name="year" type="number" onChange={handleChange} />
          <Input label="Daily Price ($)" name="price" type="number" onChange={handleChange} />
          <Select
            label="Category"
            name="category"
            options={["SUV", "Sedan", "Luxury"]}
            onChange={handleChange}
          />
        </div>

        {/* Transmission / Fuel / Seats */}
        <div className="grid md:grid-cols-3 gap-6">
          <Select
            label="Transmission"
            name="transmission"
            options={["Automatic", "Manual"]}
            onChange={handleChange}
          />
          <Select
            label="Fuel Type"
            name="fuel"
            options={["Petrol", "Diesel", "Electric"]}
            onChange={handleChange}
          />
          <Input label="Seating Capacity" name="seats" type="number" onChange={handleChange} />
        </div>

        {/* Location */}
        <Select
          label="Location"
          name="location"
          options={["Delhi", "Mumbai", "Bangalore"]}
          onChange={handleChange}
        />

        {/* Description */}
        <div>
          <label className="text-sm font-medium">Description</label>
          <textarea
            name="description"
            rows="4"
            className="input"
            placeholder="Car description..."
            onChange={handleChange}
          />
        </div>

        {/* Button */}
        <button
          onClick={handleSubmit}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Add Car
        </button>
      </div>
    </div>
  );
};

export default AddCar;
