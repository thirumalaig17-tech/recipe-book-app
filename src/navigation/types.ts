import { NavigatorScreenParams } from '@react-navigation/native';

export type RecipesStackParamList = {
  Home: undefined;
  RecipeDetail: { recipeId: string };
};

export type FavouritesStackParamList = {
  Favourites: undefined;
  RecipeDetail: { recipeId: string };
};

export type RootTabParamList = {
  RecipesTab: NavigatorScreenParams<RecipesStackParamList>;
  FavouritesTab: NavigatorScreenParams<FavouritesStackParamList>;
};
