import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaEnvelope,
} from "react-icons/fa";
import car_logo from "../assets/car_logo.svg"

export default function Footer() {
  return (
    <footer className="bg-white mt-24 border-t-4 border-blue-600">
      <div className="max-w-7xl mx-auto px-12 py-20 grid grid-cols-1 lg:grid-cols-5 gap-24">

        <div className="lg:col-span-2">
          <div className="flex items-center mb-8">
            <img
              src={car_logo}
              alt="Brand Logo"
              className="h-12 mr-4"
            />
          </div>

          <p className="text-gray-700 text-xl leading-relaxed mb-10 max-w-xl">
            Premium car rental service with a wide selection of luxury and
            everyday vehicles for all your driving needs.
          </p>

          <div className="flex gap-8">
            <div className="bg-blue-100 p-4 rounded-full hover:bg-blue-200 transition cursor-pointer">
              <FaFacebookF className="text-blue-700 text-2xl" />
            </div>
            <div className="bg-pink-100 p-4 rounded-full hover:bg-pink-200 transition cursor-pointer">
              <FaInstagram className="text-pink-600 text-2xl" />
            </div>
            <div className="bg-blue-50 p-4 rounded-full hover:bg-blue-100 transition cursor-pointer">
              <FaTwitter className="text-blue-400 text-2xl" />
            </div>
            <div className="bg-red-50 p-4 rounded-full hover:bg-red-100 transition cursor-pointer">
              <FaEnvelope className="text-red-500 text-2xl" />
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold uppercase tracking-wider text-blue-600 mb-8 pb-3 border-b-2 border-blue-100">
            QUICK LINKS
          </h3>
          <ul className="space-y-4 text-gray-700 text-lg">
            <li className="hover:text-blue-600 hover:translate-x-2 cursor-pointer transition duration-300 flex items-center">
              <span className="mr-2">→</span> Home
            </li>
            <li className="hover:text-blue-600 hover:translate-x-2 cursor-pointer transition duration-300 flex items-center">
              <span className="mr-2">→</span> Browse Cars
            </li>
            <li className="hover:text-blue-600 hover:translate-x-2 cursor-pointer transition duration-300 flex items-center">
              <span className="mr-2">→</span> List Your Car
            </li>
            <li className="hover:text-blue-600 hover:translate-x-2 cursor-pointer transition duration-300 flex items-center">
              <span className="mr-2">→</span> About Us
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold uppercase tracking-wider text-blue-600 mb-8 pb-3 border-b-2 border-blue-100">
            RESOURCES
          </h3>
          <ul className="space-y-4 text-gray-700 text-lg">
            <li className="hover:text-blue-600 hover:translate-x-2 cursor-pointer transition duration-300 flex items-center">
              <span className="mr-2">→</span> Help Center
            </li>
            <li className="hover:text-blue-600 hover:translate-x-2 cursor-pointer transition duration-300 flex items-center">
              <span className="mr-2">→</span> Terms of Service
            </li>
            <li className="hover:text-blue-600 hover:translate-x-2 cursor-pointer transition duration-300 flex items-center">
              <span className="mr-2">→</span> Privacy Policy
            </li>
            <li className="hover:text-blue-600 hover:translate-x-2 cursor-pointer transition duration-300 flex items-center">
              <span className="mr-2">→</span> Insurance
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold uppercase tracking-wider text-blue-600 mb-8 pb-3 border-b-2 border-blue-100">
            CONTACT
          </h3>
          <ul className="space-y-4 text-gray-700 text-lg">
            <li className="flex items-start hover:text-blue-600 transition">
              <span className="mr-3">📍</span> 1234 Luxury Drive<br/>San Francisco, CA 94107
            </li>
            <li className="flex items-center hover:text-blue-600 transition">
              <span className="mr-3">📞</span> +1 234 567890
            </li>
            <li className="flex items-center hover:text-blue-600 transition">
              <span className="mr-3">✉️</span> info@example.com
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-12 flex flex-col lg:flex-row justify-between items-center">
          <p className="text-gray-300 text-lg mb-4 lg:mb-0">© 2026 CarRental Premium. All rights reserved.</p>
          <div className="flex gap-8">
            <span className="text-gray-300 hover:text-white cursor-pointer text-lg transition border-b border-transparent hover:border-white pb-1">Privacy</span>
            <span className="text-gray-300">|</span>
            <span className="text-gray-300 hover:text-white cursor-pointer text-lg transition border-b border-transparent hover:border-white pb-1">Terms</span>
            <span className="text-gray-300">|</span>
            <span className="text-gray-300 hover:text-white cursor-pointer text-lg transition border-b border-transparent hover:border-white pb-1">Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}