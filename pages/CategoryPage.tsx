
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { fetchMealsByCategory } from '../services/foodApi';
import type { MealSummary } from '../types';
import FoodCard from '../components/FoodCard';
import Spinner from '../components/Spinner';

const CategoryPage: React.FC = () => {
  const { categoryName } = useParams<{ categoryName: string }>();
  const [meals, setMeals] = useState<MealSummary[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (categoryName) {
      const getMeals = async () => {
        try {
          setLoading(true);
          const data = await fetchMealsByCategory(categoryName);
          setMeals(data);
          setError(null);
        } catch (err) {
          setError(`Failed to fetch meals for ${categoryName}.`);
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      getMeals();
    }
  }, [categoryName]);

  if (loading) {
    return <div className="flex justify-center items-center h-64"><Spinner /></div>;
  }

  if (error) {
    return <div className="text-center text-red-500 text-xl">{error}</div>;
  }

  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">{categoryName} Dishes</h1>
      {meals.length === 0 ? (
        <p className="text-center text-gray-600">No meals found in this category.</p>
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

export default CategoryPage;
