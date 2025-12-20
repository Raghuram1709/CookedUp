import { useEffect, useState } from "react";
import { fetchMealsByCuisine } from "../services/api";

const useCuisineMeals = (cuisine) => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!cuisine) {
      setMeals([]);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetchMealsByCuisine(cuisine);
        setMeals(res.data.meals || []);
      } catch {
        setMeals([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [cuisine]);

  return { meals, loading };
};

export default useCuisineMeals;
