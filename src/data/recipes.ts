import recipesJson from './recipes.json';

export type RecipeCategory =
  | 'Breakfast'
  | 'Lunch'
  | 'Dinner'
  | 'Snacks'
  | 'Dessert';

export type FilterCategory = 'All' | RecipeCategory;

export interface Recipe {
  id: string;
  name: string;
  imageUrl: string;
  time: string;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: RecipeCategory;
  description: string;
  ingredients: string[];
  steps: string[];
}

export const RECIPES: Recipe[] = recipesJson as Recipe[];

export const CATEGORIES: FilterCategory[] = [
  'All',
  'Breakfast',
  'Lunch',
  'Dinner',
  'Snacks',
  'Dessert',
];

export function getRecipeById(id: string): Recipe | undefined {
  return RECIPES.find((recipe) => recipe.id === id);
}
