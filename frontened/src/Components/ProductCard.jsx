import React from "react";

export default function ProductCard({ data }) {
  return (
    <div
      className="w-full max-w-sm sm:max-w-md mx-auto
                    bg-white rounded-2xl shadow-lg overflow-hidden
                    hover:shadow-2xl transition duration-300"
    >
      {/* Meal Image */}
      <div className="relative">
        <img
          src={data.strMealThumb}
          alt={data.strMeal}
          className="w-full h-52 sm:h-64 object-cover"
        />

        <span
          className="absolute top-3 right-3
                         bg-orange-500 text-white
                         px-3 py-1 rounded-full text-sm"
        >
          {data.strCategory}
        </span>
      </div>

      {/* Meal Details */}
      <div className="p-4 sm:p-6 space-y-3">
        <h2
          className="text-xl sm:text-2xl font-bold
                       text-gray-800"
        >
          {data.strMeal}
        </h2>

        <div className="flex flex-wrap gap-2 text-sm">
          <span
            className="bg-orange-100 text-orange-700
                           px-3 py-1 rounded-full"
          >
            {data.strArea}
          </span>

          <span
            className="bg-gray-100 text-gray-700
                           px-3 py-1 rounded-full"
          >
            ID: {data.idMeal}
          </span>
        </div>

        {/* Instructions */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-1">Instructions</h3>

          <p
            className="text-gray-600 text-sm leading-6
                        line-clamp-4"
          >
            {data.strInstructions}
          </p>
        </div>

        {/* Ingredients */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-2">Ingredients</h3>

          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 20 }, (_, i) => {
              const ingredient = data[`strIngredient${i + 1}`];

              return ingredient?.trim() ? (
                <span
                  key={i}
                  className="bg-green-100 text-green-700
                             px-2 py-1 rounded-md text-xs"
                >
                  {ingredient}
                </span>
              ) : null;
            })}
          </div>
        </div>

        {/* YouTube Button */}
        {data.strYoutube && (
          <a
            href={data.strYoutube}
            target="_blank"
            rel="noreferrer"
            className="block text-center bg-red-500
                       hover:bg-red-600 text-white
                       font-semibold py-3 rounded-lg
                       transition duration-300"
          >
            Watch Recipe
          </a>
        )}
      </div>
    </div>
  );
}
