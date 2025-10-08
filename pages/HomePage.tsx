
import React, { useState, useEffect } from 'react';
import { fetchCategories } from '../services/foodApi';
import type { Category } from '../types';
import CategoryCard from '../components/CategoryCard';
import Spinner from '../components/Spinner';

const HomePage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getCategories = async () => {
      try {
        setLoading(true);
        const data = await fetchCategories();
        setCategories(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch categories. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    getCategories();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-64"><Spinner /></div>;
  }

  if (error) {
    return <div className="text-center text-red-500 text-xl">{error}</div>;
  }

  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">Welcome to Food-Fusion</h1>
        <p className="mt-4 text-lg text-gray-600">Explore delicious cuisines from around the world.</p>
      </div>
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.idCategory} category={category} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
