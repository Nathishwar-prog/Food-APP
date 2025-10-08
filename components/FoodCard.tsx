
import React from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { addItem } from '../store/cartSlice';
import type { MealSummary } from '../types';

interface FoodCardProps {
  meal: MealSummary;
}

// Generate a random-ish price for display purposes
const generatePrice = (id: string) => {
  return (parseInt(id.slice(-4), 16) % 1500) / 100 + 5;
};

const FoodCard: React.FC<FoodCardProps> = ({ meal }) => {
  const dispatch = useAppDispatch();
  const price = generatePrice(meal.idMeal);

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault(); // Prevent link navigation when clicking the button
    dispatch(addItem({
      id: meal.idMeal,
      name: meal.strMeal,
      image: meal.strMealThumb,
      price: price
    }));
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden group transform hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <Link to={`/meal/${meal.idMeal}`} className="block">
        <img 
          src={meal.strMealThumb} 
          alt={meal.strMeal} 
          className="w-full h-48 object-cover" 
        />
        <div className="p-4 flex-grow">
          <h3 className="text-lg font-semibold text-gray-800 truncate group-hover:text-orange-500 transition-colors duration-300">
            {meal.strMeal}
          </h3>
        </div>
      </Link>
       <div className="p-4 pt-0 mt-auto flex justify-between items-center">
        <p className="text-xl font-bold text-gray-900">${price.toFixed(2)}</p>
        <button 
          onClick={handleAddToCart}
          className="bg-orange-500 text-white font-bold py-2 px-4 rounded-full hover:bg-orange-600 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-opacity-50"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default FoodCard;
