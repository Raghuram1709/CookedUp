import React from 'react';
import {Routes, Route } from 'react-router-dom';
import Navbar from './components/NavBar';
import Home from './pages/Home';
import RandomPage from './pages/Randompage';
import SearchPage from './pages/SeachPage';
import useCategories from "./hooks/useCategories";
import useCuisines from "./hooks/useCuisines";
import FilteredMealsPage from "./pages/FilteredMealsPage"
import RecipeDetails from './pages/RecipeDetails';
function App() {
  const categories = useCategories();
  const cuisines = useCuisines();
  return (
    <>
      <Navbar
        categories={categories}
        cuisines={cuisines}
      />
      <div style={{paddingTop:"50px", paddingBottom:"50px"}}> 
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:type/:name" element={<FilteredMealsPage />} />
          <Route path="/search/:query" element={<SearchPage />} />
          <Route path="/random" element={<RandomPage />} />
          <Route path="/meal/:id" element={<RecipeDetails/> } />
        </Routes>
      </div>
    
    </>
    
  );
}

export default App;
