import { useState } from "react";
import home_car from "../../assets/home_car.png"
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FiSearch } from "react-icons/fi";


export default function Home() {
    const [pickupDate, setPickupDate] = useState(null);
    const [returnDate, setReturnDate] = useState(null);

    return (


        
        <div className="pt-28 min-h-screen bg-gray-50 flex flex-col items-center">

            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
                Luxury Cars on Rent
            </h1>

            <div className="mt-12 bg-white shadow-2xl flex flex-wrap md:flex-nowrap items-center gap-14 
                px-16 py-8 w-[98%] max-w-6xl rounded-full">

                <div>
                    <p className="text-lg font-semibold mb-2">Pickup Location</p>
                    <select className="text-lg outline-none text-gray-500 bg-transparent">
                        <option>Select location</option>
                        <option>Delhi</option>
                        <option>Chandigarh</option>
                        <option>Mumbai</option>
                        <option>Pune</option>

                    </select>
                </div>

                <div>
                    <p className="text-lg font-semibold mb-2">Pick-up Date</p>
                    <DatePicker
                        selected={pickupDate}
                        onChange={setPickupDate}
                        placeholderText="Select date"
                        className="text-lg outline-none text-gray-500 bg-transparent"
                    />
                </div>

                <div>
                    <p className="text-lg font-semibold mb-2">Return Date</p>
                    <DatePicker
                        selected={returnDate}
                        onChange={setReturnDate}
                        minDate={pickupDate}
                        placeholderText="Select date"
                        className="text-lg outline-none text-gray-500 bg-transparent"
                    />
                </div>

                <button
                    className="ml-auto bg-blue-600 hover:bg-blue-700 transition 
             text-white text-lg px-12 py-5 rounded-full 
             flex items-center gap-3"
                >
                    <FiSearch size={22} />
                    Search
                </button>

            </div>


            <img
                src={home_car}
                alt="car"
                className="mt-24 w-[95%] max-w-6xl"
            />
        </div>
    );
}
