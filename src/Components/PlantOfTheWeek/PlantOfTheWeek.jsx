import React from "react";

const PlantOfTheWeek = () => {
  const plant =  {
    "plantId": 4,
    "plantName": "Aloe Vera",
    "category": "Succulent",
    "price": 12,
    "rating": 5,
    "availableStock": 25,
    "careLevel": "Easy",
    "description": "A low-maintenance succulent with medicinal properties, ideal for bright indoor spots.",
    "image": "https://media.istockphoto.com/id/171384767/photo/aloe-vera-plant-growth-in-farm.jpg?s=612x612&w=0&k=20&c=O5RciB1rLnEp99_9wPl-EB5pdeEmABe8Rt1oVTbLJ20=",
    "providerName": "Nature's Corner"
  };

  return (
    <section className="my-20 mx-auto max-w-6xl bg-[#143F2A]/60 backdrop-blur-md border border-[#1E4D32] rounded-3xl p-8 md:p-12 shadow-lg text-center text-white">
      <h2 className="text-3xl md:text-4xl font-bold text-[#7BE495] mb-8">
        🌿 Plant of the Week
      </h2>

      <div className="flex flex-col md:flex-row items-center justify-center gap-10">
        <img
          src={plant.image}
          alt={plant.name}
          className="w-64 h-64 object-cover rounded-2xl shadow-lg border-2 border-[#7BE495]/50"
        />
        <div className="text-left max-w-md">
          <h3 className="text-2xl font-semibold text-[#A8E6A3]">
            {plant.name}
          </h3>
          <p className="text-gray-300 mt-3 leading-relaxed">
            {plant.description}
          </p>

          <div className="flex items-center justify-between mt-6">
            <p className="text-[#7BE495] font-semibold text-lg">
              💲{plant.price}
            </p>
            <p className="text-yellow-400 font-semibold">⭐ {plant.rating}</p>
          </div>

          <button className="mt-8 bg-[#1F6F3B] hover:bg-[#279552] text-white font-medium px-6 py-2 rounded-full shadow-md transition-all duration-300 cursor-pointer">
            View More
          </button>
        </div>
      </div>
    </section>
  );
};

export default PlantOfTheWeek;
