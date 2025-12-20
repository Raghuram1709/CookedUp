import axios from "axios";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

//  Category-related
export const fetchCategories = () =>
  axios.get(`${BASE_URL}/categories.php`);

export const fetchMealsByCategory = (category) =>
  axios.get(`${BASE_URL}/filter.php`, { params: { c: category } });

//  Cuisine (Area)-related
export const fetchCuisines = () =>
  axios.get(`${BASE_URL}/list.php?a=list`);

export const fetchMealsByCuisine = (cuisine) =>
  axios.get(`${BASE_URL}/filter.php`, { params: { a: cuisine } });

//  Search-related
export const fetchMealsBySearch = (query) =>
  axios.get(`${BASE_URL}/search.php`, { params: { s: query } });

export const fetchMealsByFirstLetter = (letter) =>
  axios.get(`${BASE_URL}/search.php`, { params: { f: letter } });

//  Lookup
export const fetchMealById = (id) =>
  axios.get(`${BASE_URL}/lookup.php`, { params: { i: id } });

//  Ingredient-related
export const fetchAllIngredients = () =>
  axios.get(`${BASE_URL}/list.php?i=list`);

export const fetchMealsByIngredient = (ingredient) =>
  axios.get(`${BASE_URL}/filter.php`, { params: { i: ingredient } });

//  Randoms & Featured
export const fetchRandomMeal = () =>
  axios.get(`${BASE_URL}/random.php`);





