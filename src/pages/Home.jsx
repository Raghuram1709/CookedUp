import React, { useEffect, useState } from "react";
import "../styles/home.css"
import MostSearched from "../components/MostSearched";
import Famousitems from "../components/FamousItem";


const Home = () => {

  const [selectdeType, setSelectedType] = useState("")

  const handletypes = (type) => {
     if (selectdeType === type){
      setSelectedType(null);
     }else {
       setSelectedType(type);

     }
  };

  return (
    <div className="home-page" 
    >
      <div className="hero-section">
        <h1 className="title">
          Welcome to C
          <div className="logo-imgs">
            <img className= "logo2" src="/logo2.png" alt=""  style={{
            }}/>
            <img className="logo1" src="/logo1.png" alt=""  style={{
            }}/>
          </div>
          kedUp! <span>🍳</span>
        </h1>
        <p>Search, discover, and cook recipes that fit your vibe — because every meal deserves flavor, style, and soul.</p>
      </div>
      <div>
        <MostSearched/>
      </div>
      <div className="types-btns">
        <button onClick={() => handletypes("nonveg")}>NON - VEG</button>
        <button onClick={() => handletypes("veg")}>VEG</button>
      </div>
      {selectdeType && <Famousitems type={selectdeType} />}
    </div>
  );
};

export default Home;
