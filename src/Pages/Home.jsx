import React from "react";
import MyContainar from "../Layouts/MyContainar";
import UseAllPlants from "../Hooks/Plants";
import PlantsCard from "../Components/PlantsCard/PlantsCard";
import HeroSection from "../Components/Hero/HeroSection";
import PlantsTips from "../Components/PlantsTips/PlantsTips";
import GreenExperts from "../Components/GreenExparts/GreenExparts";
import PlantOfTheWeek from "../Components/PlantOfTheWeek/PlantOfTheWeek";

const Home = () => {
  const { plants } = UseAllPlants();
  console.log(plants);
  return (
      <div >
          
      <div>
         <HeroSection plants={plants} />
         </div>
          
          <MyContainar>
      <div className="my-5">
        <h1 className="font-bold text-2xl md:text-4xl">
          Top Rated <span className="text-[#22C55E]">Indoor</span> Plants
        </h1>
      </div>
      <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 overflow-x-hidden">
        {plants.map((plant) => (
          <PlantsCard plant={plant}></PlantsCard>
        ))}
      </div>
          </MyContainar>
          
          <PlantsTips />
      <GreenExperts />
      < PlantOfTheWeek></PlantOfTheWeek>
    </div>
  );
};

export default Home;
