
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { fetchMealDetails } from '../services/foodApi';
import type { MealDetail } from '../types';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { addItem } from '../store/cartSlice';
import Spinner from '../components/Spinner';

// Generate a random-ish price for display purposes
const generatePrice = (id: string) => {
  return (parseInt(id.slice(-4), 16) % 1500) / 100 + 5;
};

const DetailPage: React.FC = () => {
  const { mealId } = useParams<{ mealId: string }>();
  const [meal, setMeal] = useState<MealDetail | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (mealId) {
      const getMealDetails = async () => {
        try {
          setLoading(true);
          const data = await fetchMealDetails(mealId);
          setMeal(data);
          setError(null);
        } catch (err) {
          setError('Failed to fetch meal details.');
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      getMealDetails();
    }
  }, [mealId]);

  const handleAddToCart = () => {
    if (meal) {
      dispatch(addItem({
        id: meal.idMeal,
        name: meal.strMeal,
        image: meal.strMealThumb,
        price: generatePrice(meal.idMeal)
      }));
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64"><Spinner /></div>;
  }

  if (error || !meal) {
    return <div className="text-center text-red-500 text-xl">{error || 'Meal not found.'}</div>;
  }

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient) {
      ingredients.push(`${measure} ${ingredient}`);
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-xl p-4 md:p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <img src={meal.strMealThumb} alt={meal.strMeal} className="w-full rounded-lg object-cover" />
        </div>
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{meal.strMeal}</h1>
          <p className="text-3xl font-bold text-orange-600 mb-6">${generatePrice(meal.idMeal).toFixed(2)}</p>
          
          <button 
            onClick={handleAddToCart}
            className="w-full bg-orange-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-600 transition-colors duration-300 text-lg flex items-center justify-center space-x-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span>Add to Cart</span>
          </button>

          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-3">Ingredients</h2>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              {ingredients.map((ing, index) => <li key={index}>{ing}</li>)}
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">Instructions</h2>
        <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{meal.strInstructions}</p>
      </div>
    </div>
  );
};

export default DetailPage;
