import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchMealsBySearch } from "../services/api";
import RecipeCard from "../components/RecipeCard";

const SearchPage = () => {
    const {query} = useParams();
    const[meals, setMeals] = useState([]);
    const[loading, setLoading] = useState(true);
    
    useEffect(() => {
        const searchMeal = async () =>{
            try {
                const res = await fetchMealsBySearch(query);
                setMeals(res.data.meals || []);
            } catch (err) {
                console.error("Error fetching meals by Search:", err)
            } finally {
                setLoading(false)
            }
        };
        searchMeal();
    },[query])

    return (
        <div>
            {loading ? (
                <p>Loading...</p>
            ) : meals.length === 0 ? (
                <div className="apo"><h2>Unfortunately, we couldn’t find the recipe you’re searching for. We’re sorry.</h2></div>
            ) : (
                <RecipeCard meals={meals}/>
            )
        
        }
        </div>
    )
};

export default SearchPage;