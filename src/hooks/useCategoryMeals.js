import { useEffect, useState } from "react";
import { fetchMealsByCategory } from "../services/api";

const useCategoryMeals = (category) => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!category) {
      setMeals([]);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetchMealsByCategory(category);
        setMeals(res.data.meals || []);
      } catch {
        setMeals([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [category]);

  return { meals, loading };
};

export default useCategoryMeals;
