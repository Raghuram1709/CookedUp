import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/recipeCard.css";
import { FavoriteStar, LikeButton } from "./FavoriteIcons";

const RecipeCard = ({ meals,  isMost = false, showFull = true }) => {
  const navigate = useNavigate();

  const handleClick = (id) => {
    navigate(`/meal/${id}`);
  };

  // Render limited info for compact display
  const renderLimitedInfo = (meal) => (
      <div key={meal.idMeal} className="limited-card">
        <img src={meal.strMealThumb} alt={meal.strMeal} />
        <h3>
            {meal.strMeal.length > 20 ? meal.strMeal.slice(0, 15) + "..." : meal.strMeal}
        </h3>
        <button className={`way-to-rec ${!showFull ? "limited" : ""}`} onClick={() => handleClick(meal.idMeal)}>
              Full Recipe
        </button>
      </div>
  );

  // Render full recipe card
  const renderFullCard = (meal) => (
    <div
      key={meal.idMeal}
      className={`recipe-card ${isMost ? "most-searched" : ""}`}
    >
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <div className="content">
        <h3>
          {meal.strMeal.length > 20 ? meal.strMeal.slice(0, 20) + "..." : meal.strMeal}
        </h3>
        <div className="l-f-butn">
          <div className="icons">
            <button><LikeButton /></button>
            <button><FavoriteStar /></button>
          </div>
          <button className="way-to-rec" onClick={() => handleClick(meal.idMeal)}>
            Full Recipe
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`${showFull ? "recipe-grid" : "limited-grid"}`}>
      {meals
        .filter((meal) => meal.strMealThumb)
        .map((meal) => (showFull ? renderFullCard(meal) : renderLimitedInfo(meal)))}
    </div>
  );
};

export default RecipeCard;
