import { useEffect, useState } from "react";
import { fetchCuisines } from "../services/api";

const useCuisines = () => {
  const [cuisines, setCuisines] = useState([]);

  useEffect(() => {
    fetchCuisines()
      .then((res) => {
        const meals = res?.data?.meals || [];
        const names = meals.map((m) => m.strArea);
        setCuisines(names);
      })
      .catch((err) => {
        console.error("Failed to fetch cuisines:", err);
        setCuisines([]);
      });
  }, []);

  return cuisines;
};

export default useCuisines;
