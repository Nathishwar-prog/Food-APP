
import axios from 'axios';
import type { Category, MealSummary, MealDetail } from '../types';

const apiClient = axios.create({
  baseURL: 'https://www.themealdb.com/api/json/v1/1/',
});

export const fetchCategories = async (): Promise<Category[]> => {
  const response = await apiClient.get<{ categories: Category[] }>('categories.php');
  return response.data.categories;
};

export const fetchMealsByCategory = async (categoryName: string): Promise<MealSummary[]> => {
  const response = await apiClient.get<{ meals: MealSummary[] | null }>(`filter.php?c=${categoryName}`);
  return response.data.meals || [];
};

export const fetchMealDetails = async (mealId: string): Promise<MealDetail | null> => {
  const response = await apiClient.get<{ meals: MealDetail[] | null }>(`lookup.php?i=${mealId}`);
  return response.data.meals ? response.data.meals[0] : null;
};

export const searchMealsByName = async (query: string): Promise<MealDetail[]> => {
  const response = await apiClient.get<{ meals: MealDetail[] | null }>(`search.php?s=${query}`);
  return response.data.meals || [];
};
