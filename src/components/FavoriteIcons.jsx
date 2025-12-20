import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as solidHeart } from "@fortawesome/free-solid-svg-icons";
import { faHeart as regularHeart } from "@fortawesome/free-regular-svg-icons";
import { faStar as solidStar } from "@fortawesome/free-solid-svg-icons";
import { faStar as regularStar } from "@fortawesome/free-regular-svg-icons";
import '../styles/favoriteIcons.css'

export function LikeButton() {
  const [liked, setLiked] = useState(false);
  const [burst, setBurst] = useState(false);

  const handleClick = () => {
    setLiked(!liked);
    if (!liked) {
      setBurst(true);
      setTimeout(() => setBurst(false), 500);
    }
  };

  return (
    <div className="icon-wrapper">
      <FontAwesomeIcon
        icon={liked ? solidHeart : regularHeart}
        className={`heart-icon ${liked ? "liked pop" : ""}`}
        onClick={handleClick}
      />
      {burst && <div className="burst heart-burst" />}
    </div>
  );
}

export function FavoriteStar() {
  const [favorited, setFavorited] = useState(false);
  const [burst, setBurst] = useState(false);
  const handleClick = () => {
    setFavorited(!favorited);
    if (!favorited){
      setBurst(true);
      setTimeout(() => setBurst(false), 500);
    }
  };

  return (
    <div className="icon-wrapper">
      <FontAwesomeIcon
      icon={favorited ? solidStar : regularStar}
      className={`star-icon ${favorited ? "favorited pop" : ""}`}
      onClick={handleClick}
    />
    {burst && <div burst star-burst/>}
    </div>
  );
}
