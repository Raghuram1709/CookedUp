import React, { useState } from "react";
import useRandomMeal from "../hooks/useRandomMeal";
import RecipeCard from "../components/RecipeCard";
import '../styles/randompage.css';

const RandomPage = () => {
  const { meal, loading, error, getRandomMeal } = useRandomMeal();
  const [spinning, setSpinning] = useState(false);

  const handleClick = () => {
    setSpinning(true);  
    getRandomMeal();     
  };

  const handleAnimationEnd = () => {
    setSpinning(false);  
  };

  return (
    <div className="random-grid">
      <div className="random-card-container">
        <h3>Reveal a surprise recipe in one click</h3>

        {/* Coin flips while loading */}
        {(!meal || spinning) && (
          <div
            className={`coin-container ${spinning ? 'spinning-3' : ''}`}
            onAnimationEnd={handleAnimationEnd}
          >
            <div className="coin">
              <img className="coin-face front" src="/logo2.png" alt="Front" />
              <img className="coin-face back" src="/logo1.png" alt="Back" />
            </div>
          </div>
        )}

        {/* Recipe shows after spinning */}
        {meal && !spinning && (
          <RecipeCard meals={[meal]} />
        )}

        <button className="random-btn" onClick={handleClick}>
          {meal ? "Spin Again!" : "Unleash a Dish!"}
        </button>

        {error && <p style={{ color: 'red' }}>{error}</p>}
      </div>
    </div>
  );
};

export default RandomPage;
