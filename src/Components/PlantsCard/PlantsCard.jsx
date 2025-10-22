import React from 'react';
import Raging from '../../assets/star.png';
import { Link } from 'react-router';

const PlantsCard = ({ plant }) => {
  const { image, price, rating, plantName, plantId } = plant;

  return (
    <div className="p-5 border border-gray-200 rounded-xl shadow-lg space-y-4 bg-gradient-to-b from-green-50 via-green-100 to-white hover:shadow-2xl transition-shadow duration-300">
      <div className="w-full h-[300px] border border-gray-200 rounded-xl overflow-hidden">
        <img
          className="w-full h-full object-cover rounded-xl transform hover:scale-105 transition-transform duration-500"
          src={image}
          alt={plantName}
        />
      </div>


      <div className="font-bold text-2xl text-green-900">
        <h1>{plantName}</h1>
      </div>

 
      <div className="flex items-center justify-between">
        <p className="font-semibold text-lg md:text-xl text-green-800">{price} $</p>
        <p className="flex items-center font-semibold text-lg md:text-xl text-green-800">
          <img className="w-5 h-5 mr-2" src={Raging} alt="star" />
          {rating}
        </p>
      </div>

      <div>
        <Link to={`/plants/${plantId}`}>
          <button className="px-6 py-2 rounded-full bg-green-600 hover:bg-green-700 text-white font-semibold shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer">
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
};

export default PlantsCard;
