import useMealbyId from "../hooks/useMealbyId";
import RecipeCard from "./RecipeCard";
import "../styles/MostSearched.css";

export const MealFetcher = ({ id, mode = "limited" }) => {
  const { meal, loading } = useMealbyId(id);

  if (loading) return <p>Loading....</p>; 
  if (!meal) return null;

  const showFull = mode === "full";
  return <RecipeCard meals={[meal]} isMost={true} showFull={showFull} />;
};

const MostSearched = () => {
  const Ids = [52806, 53028, 52858, 52990, 52805, 53065, 52975, 53076, 52968, 52795];

  return (
    <div className="most-searched-wrapper">
      <h1>Most Searched Recipes</h1>
      <div className="rec-wrapper">
        <div className="rec-container">
          {/* Using cached hook, duplicates won't refetch */}
          {[...Ids, ...Ids].map((id, index) => (
            <MealFetcher key={index} id={id} mode="full" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MostSearched;
