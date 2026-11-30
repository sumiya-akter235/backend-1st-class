import { useEffect, useState } from "react";
import ProductCard from "../Components/ProductCard";
export default function Home() {
  const [meals, setMeals] = useState([]);
  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?f=a")
      .then((response) => response.json())
      .then((data) => setMeals(data.meals));
  }, []);
  console.log(meals);

  return (
    <div className="bg-blue-200 flex flex-col justify-center  gap-4  border-4">
      {meals?.map((product) => (
        <ProductCard  data={product}></ProductCard>
      ))}
    </div>
  );
}
