// hooks/useRandomMeal.js
import { useState } from "react";
import { fetchRandomMeal } from "../services/api";

const useRandomMeal = () => {
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getRandomMeal = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetchRandomMeal();
      setMeal(res.data.meals[0]);
    } catch (err) {
      setError("Failed to fetch random meal");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return { meal, loading, error, getRandomMeal };
};

export default useRandomMeal;
