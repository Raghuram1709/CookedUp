import { MealFetcher } from "./MostSearched";
import React from "react";

const Famousitems = ({ type }) => {
  const Items = {
    Non_Veg: [
      52772, 52937, 53028, 52851, 52806, 52813, 52809,
      52959, 52843, 52974, 52805, 53083, 52968, 53032
    ],
    Veg: [
      52785, 52865, 52771, 52868, 52864, 52777, 53081,
      52965, 52897, 52867
    ]
  };

  const selectedItems = type.toLowerCase() === "nonveg" ? Items.Non_Veg : Items.Veg;

  return (
    <div className="fam-wrapper">
      <div className="fam-container">
        {[...selectedItems, ...selectedItems].map((id) => (
          <MealFetcher key={id} id={id} mode="limited" />
        ))}
      </div>
    </div>
  );
};

export default Famousitems;
