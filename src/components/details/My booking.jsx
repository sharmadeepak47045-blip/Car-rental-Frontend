const MyBookings = () => {
  return (
    <div className="w-full min-h-screen bg-white px-10 py-8">
      
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">
          My Bookings
        </h1>
        <p className="text-gray-500 mt-1">
          View and manage your all car bookings
        </p>
      </div>

      <div className="flex items-center justify-center h-[60vh]">
        <p className="text-gray-400 text-lg">
          No bookings found
        </p>
      </div>

    </div>
  );
};

export default MyBookings;
