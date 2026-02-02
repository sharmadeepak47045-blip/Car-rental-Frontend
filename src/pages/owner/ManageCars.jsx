const ManageCars = () => {
  return (
    <div className="p-8 bg-white min-h-screen">
      {/* Header */}
      <h1 className="text-3xl font-semibold">Manage Cars</h1>
      <p className="text-gray-500 mt-2 max-w-2xl">
        View all listed cars, update their details, or remove them from the
        booking platform.
      </p>

      {/* Table */}
      <div className="mt-8 max-w-5xl">
        <div className="border border-gray-200 rounded-xl overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-5 px-6 py-4 text-sm font-medium text-gray-600 bg-white">
            <span>Car</span>
            <span>Category</span>
            <span>Price</span>
            <span>Status</span>
            <span>Actions</span>
          </div>

          {/* Empty State */}
          <div className="px-6 py-10 text-center text-gray-400 text-sm">
            No cars added yet
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageCars;
