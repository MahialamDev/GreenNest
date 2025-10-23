import React from 'react';
import { toast } from 'react-toastify';

const DetailsCard = ({ plant }) => {
  const handleBook = (e) => {
    e.preventDefault()
    e.target.reset()
    toast("Booking Successfully!!");
  }
    return (
        <div className="max-w-6xl mx-auto p-6">
      <div className="bg-white shadow-lg rounded-xl overflow-hidden">
        {/* Plant Image */}
        <div className="w-full">
          <img
            src={plant.image}
            alt={plant.plantName}
            className="w-full h-[350px] object-cover"
          />
        </div>

        {/* Details & Form */}
        <div className="md:flex md:gap-6 p-6">
          {/* Plant Info */}
          <div className="md:w-1/2 mb-6 md:mb-0">
            <h1 className="text-3xl font-bold text-green-700">{plant.plantName}</h1>
            <p className="mt-2 text-gray-700">{plant.description}</p>
            <div className="mt-4 space-y-1 text-gray-800">
              <p><span className="font-semibold">Category:</span> {plant.category}</p>
              <p><span className="font-semibold">Price:</span> ${plant.price}</p>
              <p><span className="font-semibold">Rating:</span> {plant.rating} ⭐</p>
              <p><span className="font-semibold">Stock:</span> {plant.availableStock}</p>
              <p><span className="font-semibold">Care Level:</span> {plant.careLevel}</p>
              <p><span className="font-semibold">Provider:</span> {plant.providerName}</p>
            </div>
          </div>

          {/* Book Consultation Form */}
          <div className="md:w-1/2 p-4 border rounded-lg shadow-sm bg-gray-50 text-black">
            <h2 className="text-2xl font-semibold text-green-700 mb-4">Book Consultation</h2>
            <form onSubmit={handleBook}  className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Your Name"
                className="border p-2 rounded focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="border p-2 rounded focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="border p-2 rounded focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
              <input
                type="date"
                className="border p-2 rounded focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
              <textarea
                placeholder="Message"
                className="border p-2 rounded focus:ring-2 focus:ring-green-500 focus:outline-none"
                rows={3}
              />
                <button
                  
                type="submit"
                className=" text-white font-semibold py-2 rounded bg-[#157759] hover:bg-[#125c45] transition"
              >
                Book Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
    );
};

export default DetailsCard;