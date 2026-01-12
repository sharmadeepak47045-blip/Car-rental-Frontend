export default function Subscribe() {
  return (
    <div className="py-20 text-center">
      <h2 className="text-4xl md:text-5xl font-semibold mb-2">
        Never Miss a Deal!
      </h2>

      <p className="text-gray-400 mb-10 text-lg md:text-xl">
        Subscribe to get the latest offers, new arrivals, and exclusive discounts
      </p>

      <div className="flex justify-center">
        <div className="flex w-full max-w-2xl border border-gray-300 rounded-lg overflow-hidden">
          <input
            type="email"
            placeholder="Enter your email id"
            required
            className="flex-1 px-5 py-4 text-lg text-gray-700 focus:outline-none"
          />

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 font-semibold text-lg">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
}
