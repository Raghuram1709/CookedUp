import { useEffect, useState } from "react";
import { fetchMealById } from "../services/api";

// 🔥 Global in-memory cache — shared by all components using this hook
const mealCache = {};

const useMealbyId = (id) => {
  const [meal, setMeal] = useState(mealCache[id] || null);
  const [loading, setLoading] = useState(!mealCache[id]);

  useEffect(() => {
    if (!id) {
      setMeal(null);
      return;
    }

    // ✅ If cached, no need to fetch again
    if (mealCache[id]) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await fetchMealById(id);
        const fetchedMeal = data?.data?.meals?.[0] || null;

        if (fetchedMeal) {
          mealCache[id] = fetchedMeal; // save in cache
          setMeal(fetchedMeal);
        } else {
          setMeal(null);
        }
      } catch (err) {
        console.error("Error fetching meal:", err);
        setMeal(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  return { meal, loading };
};

export default useMealbyId;
