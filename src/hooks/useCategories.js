import { useEffect, useState } from "react";
import { fetchCategories } from "../services/api";

const useCategories = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories()
      .then((res) => {
        const names = res.data.categories.map((cat) => cat.strCategory);
        setCategories(names);
      })
      .catch(console.error);
  }, []);

  return categories;
};

export default useCategories;
