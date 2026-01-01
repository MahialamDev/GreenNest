import React from 'react';
import MyContainar from '../Layouts/MyContainar';
import PlantsCard from '../Components/PlantsCard/PlantsCard';
import UseAllPlants from "../Hooks/Plants";

const Plants = () => {
    const { plants } = UseAllPlants();
    return (
        <div>
            <MyContainar>
      <div className="my-5">
        <h1 className="font-bold text-2xl md:text-4xl">
          <span className="text-[#22C55E]">All</span> Plants
        </h1>
      </div>
      <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {plants.map((plant) => (
          <PlantsCard plant={plant}></PlantsCard>
        ))}
      </div>
          </MyContainar>
        </div>
    );
};

export default Plants;