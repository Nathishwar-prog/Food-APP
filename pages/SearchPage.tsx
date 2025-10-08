
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { searchMealsByName } from '../services/foodApi';
import type { MealDetail } from '../types';
import FoodCard from '../components/FoodCard';
import Spinner from '../components/Spinner';

const SearchPage: React.FC = () => {
  const { query } = useParams<{ query: string }>();
  const [meals, setMeals] = useState<MealDetail[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (query) {
      const getMeals = async () => {
        try {
          setLoading(true);
          const data = await searchMealsByName(query);
          setMeals(data);
          setError(null);
        } catch (err) {
          setError(`Failed to search for meals.`);
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      getMeals();
    }
  }, [query]);

  if (loading) {
    return <div className="flex justify-center items-center h-64"><Spinner /></div>;
  }

  if (error) {
    return <div className="text-center text-red-500 text-xl">{error}</div>;
  }

  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
        Search Results for: <span className="text-orange-500">{query}</span>
      </h1>
      {meals.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">No meals found matching your search. Please try a different term.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {meals.map((meal) => (
            <FoodCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchPage;
