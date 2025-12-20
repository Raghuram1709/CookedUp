import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";
import { fetchMealsByCategory, fetchMealsByCuisine } from "../services/api";

const fetchers = {
  category: fetchMealsByCategory,
  cuisine: fetchMealsByCuisine,
};

const FilteredMealsPage = () => {
  const { type, name } = useParams(); 
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getMeals = async () => {
      setLoading(true);
      try {
        if (!fetchers[type]) throw new Error(`Invalid filter type: ${type}`);

        const res = await fetchers[type](name);
        setMeals(res.data.meals || []);
      } catch (err) {
        console.error(`Error fetching meals by ${type}:`, err);
        setMeals([]);
      } finally {
        setLoading(false);
      }
    };

    getMeals();
  }, [type, name]);

  return (
    <div className={`${type}-res`}>
      {loading ? (
        <p>Loading...</p>
      ) : meals.length === 0 ? (
        <p>Unfortunately, we couldn’t find the recipe you’re searching for in {type}. We’re sorry</p>
      ) : (
        <RecipeCard meals={meals} />
      )}
    </div>
  );
};

export default FilteredMealsPage;
