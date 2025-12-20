import { useEffect, useState } from "react";
import { fetchMealsBySearch } from "../services/api";

const useSearchMeals = (query) => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) {
      setMeals([]);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetchMealsBySearch(query);
        setMeals(res.data.meals || []);
        console.log(res.data.meals);
      } catch {
        setMeals([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [query]);

  return { meals, loading };
};

export default useSearchMeals;
