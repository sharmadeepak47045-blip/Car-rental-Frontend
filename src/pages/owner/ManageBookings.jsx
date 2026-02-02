const ManageBookings = () => {
  return (
    <div className="p-8 bg-white min-h-screen">
      {/* Header */}
      <h1 className="text-3xl font-semibold">Manage Bookings</h1>
      <p className="text-gray-500 mt-2 max-w-2xl">
        Track all customer bookings, approve or cancel requests, and manage
        booking statuses.
      </p>

      <div className="mt-8 max-w-5xl">
        <div className="border border-gray-200 rounded-xl overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-5 px-6 py-4 text-sm font-medium text-gray-600">
            <span>Car</span>
            <span>Date Range</span>
            <span>Total</span>
            <span>Payment</span>
            <span>Actions</span>
          </div>

          <div className="px-6 py-10 text-center text-gray-400 text-sm">
            No bookings found
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageBookings;
