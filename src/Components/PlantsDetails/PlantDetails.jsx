import React, { useContext } from "react";
import { useNavigate, useParams } from "react-router";
import UsePlants from "../../Hooks/Plants";
import DetailsCard from "./DetailsCard";
import { AuthContext } from "../../Contex/AuthContex";

const PlantDetailDesign = () => {
  const { user } = useContext(AuthContext);
  const { id } = useParams();
  const navigate = useNavigate();
  console.log(id);
  const { plants, loading } = UsePlants();
  if (loading) return <p>Loading</p>;

  const plantDetails = plants.filter((p) => p.plantId === Number(id));

  return (
    <div>
      {user ? (
        <div>
          {plantDetails.map((plant) => (
            <DetailsCard key={plant.plantId} plant={plant} />
          ))}
        </div>
      ) : (
        navigate("/signin")
      )}
    </div>
  );
};

export default PlantDetailDesign;
