import axios from "axios";
import { useEffect, useState } from "react";

const UsePlants = () => {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios("../allPlants.json")
      .then((res) => setPlants(res.data))
      .catch((err) => setError(err))
      .finally(setLoading(false));
  }, []);

  return { plants, loading, error };
};

export default UsePlants;
