import review from "../../assets/review.js";

export default function Experience() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">What Our Customers Say</h2>
        <p className="text-gray-500">
          Discover how our exercise programs help people achieve their fitness goals.
        </p>
      </div>

      <div className="mt-12 max-w-6xl mx-auto grid gap-8 md:grid-cols-3">
        {review.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-md text-center
                       hover:shadow-xl transition cursor-pointer"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-16 h-16 mx-auto mb-4 rounded-full"
            />

            <h3 className="text-lg font-semibold">{item.name}</h3>
            <p className="text-sm text-gray-400 mb-2">{item.location}</p>

            <div className="flex justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-5 h-5 text-blue-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.538 1.118l-3.37-2.448a1 1 0 00-1.176 0l-3.37 2.448c-.783.57-1.838-.197-1.538-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.065 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
                </svg>
              ))}
            </div>

            <p className="text-sm text-gray-500">"{item.text}"</p>
          </div>
        ))}
      </div>
    </section>
  );
}
