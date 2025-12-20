import React, { useState } from "react";
import { useParams } from "react-router-dom";
import useMealbyId from "../hooks/useMealbyId";
import { FavoriteStar, LikeButton } from "../components/FavoriteIcons";
import "../styles/recipedetails.css";

const RecipeDetails = () => {
  const { id } = useParams();
  const { meal, loading } = useMealbyId(id);
  const [showIngredients, setShowIngredients] = useState(false);
  const [animateIngredients, setAnimateIngredients] = useState(false);
  const [showProcess, setShowProcess] = useState(false); // Moved this hook to the top
  const [animateProcess, setAnimateProcess] = useState(false)

  if (loading) return <p>Loading...</p>;
  if (!meal) return <p>Meal not found</p>;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== "") {
      ingredients.push({ ingredient, measure });
    }
  }

  const toggleIngredients = () => {
    if (!showIngredients) {
      // Check if the other card is open
      if (showProcess) {
        // If Process is open, close it first
        closeProcess();
        // Wait for the closing animation to finish before starting a new one
        setTimeout(() => {
          setAnimateIngredients(true);
        }, 200);
      } else {
        // If nothing is open, start the animation directly
        setAnimateIngredients(true);
      }
      // Start the expansion after the slide-down animation has begun
      setTimeout(() => {
        setShowIngredients(true);
      }, 600);
    }
  };

  const closeIngredients = () => {
    // Hide the content first
    setShowIngredients(false);
    // Wait for the shrink animation to finish before removing the slide class
    setTimeout(() => {
      setAnimateIngredients(false);
    }, 100);
  };

  const toggleProcess = () => {
    if (!showProcess) {
      // Check if the other card is open
      if (showIngredients) {
        // If Ingredients is open, close it first
        closeIngredients();
        // Wait for the closing animation to finish before starting a new one
        setTimeout(() => {
          setAnimateProcess(true);
        }, 300);
      } else {
        // If nothing is open, start the animation directly
        setAnimateProcess(true);
      }
      // Start the expansion after the slide-down animation has begun
      setTimeout(() => {
        setShowProcess(true);
      }, 600);
    }
  };

  const closeProcess = () => {
    // Hide the content first
    setShowProcess(false);
    // Wait for the shrink animation to finish before removing the slide class
    setTimeout(() => {
      setAnimateProcess(false);
    }, 200);
  };


  return (
    <div className="recipe-detail">
      {/* Header Section */}
      <div className="header">
        <img src={meal.strMealThumb} alt={meal.strMeal} className="meal-img" />
        <div className="rec-con">
          <h2>{meal.strMeal}</h2>
          <div className="types">
            <p>
              <strong>Category:</strong> {meal.strCategory}
            </p>
            <p>
              <strong>Cuisine:</strong> {meal.strArea}
            </p>
          </div>
          <div className="icons">
            <LikeButton />
            <FavoriteStar />
          </div>
        </div>
      </div>

      <div className="content-info">
        <div className="actions">
          <div className={`ingredient-container ${animateIngredients ? "slide-down" : ""} ${showIngredients ? "expand" : ""}`}>
            <div className="img-btn">
              <img src="/screw2.png" alt="screw_img" onClick={closeIngredients} />
              <button
                className="ingredients-card "
                onClick={toggleIngredients}
              >
                <h3>Ingredients</h3>
              </button>
            </div>
            {showIngredients && (
              <ul>
                {ingredients.map((item, index) => (
                  <li 
                    
                    style={{"--delay": `${index * 0.20}s`}}
                  >
                    {item.ingredient} - {item.measure}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className={`process-container ${animateProcess ? "slide-down" : ""} ${showProcess ? "expand " : ""}`}>
            <div className="img-btn">
              <img src="/screw2.png" alt="screw_img" onClick={closeProcess} />
              <button
                className="process-btn"
                onClick={toggleProcess}
              >
                <h3>Process</h3>
              </button>
            </div>
            {showProcess && (
              <>
                <ol>
                  {meal.strInstructions
                    .split(/\r?\n/)
                    .filter((step) => step.trim() !== "")
                    .map((step, index) => (
                      <li 
                        key={`${step}-${showProcess}-${index}`}
                        style={{ "--delay": `${index * 0.15}s` }}
                      >{step}</li>
                    ))}
                </ol>
                {meal.strYoutube && (
                  <div className="vid-container">
                    <p>
                      <a
                        href={meal.strYoutube}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        🎥 Watch Video
                      </a>
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;
