const Profile = () => {
  return (
    <div className="bg-gray-100 flex justify-center py-10">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-md px-8 py-10">

        {/* Profile Header */}
        <div className="flex items-center gap-6">
          <div className="w-28 h-28 bg-indigo-100 rounded-full flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-16 h-16 text-indigo-500"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12z" />
              <path d="M12 14.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
          </div>

          <div>
            <h1 className="text-3xl font-semibold text-gray-900">
              Deepak Sharma
            </h1>
          </div>
        </div>

        <hr className="my-8" />

        {/* Contact Information */}
        <section className="mb-8">
          <h2 className="text-xs font-semibold text-gray-400 mb-4 tracking-widest">
            CONTACT INFORMATION
          </h2>

          <div className="grid sm:grid-cols-2 gap-4 text-sm text-gray-800">
            <p>
              <span className="font-medium">Email:</span>{" "}
              <span className="text-blue-600">
                sharmadeepak@47045gmail.com
              </span>
            </p>

            <p>
              <span className="font-medium">Phone:</span> 000000000
            </p>

            <p>
              <span className="font-medium">Address:</span> Not Added
            </p>
          </div>
        </section>

        {/* Basic Information */}
        <section className="mb-10">
          <h2 className="text-xs font-semibold text-gray-400 mb-4 tracking-widest">
            BASIC INFORMATION
          </h2>

          <div className="grid sm:grid-cols-2 gap-4 text-sm text-gray-800">
            <p>
              <span className="font-medium">Gender:</span> Not Selected
            </p>

            <p>
              <span className="font-medium">Birthday:</span> Not Selected
            </p>
          </div>
        </section>

        {/* Edit Button */}
        <div className="flex justify-end">
          <button className="px-8 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Edit Profile
          </button>
        </div>

      </div>
    </div>
  );
};

export default Profile;
