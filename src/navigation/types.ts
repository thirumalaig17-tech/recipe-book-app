export type RecipesStackParamList = {
  Home: undefined;
  RecipeDetail: { recipeId: string };
};

export type FavouritesStackParamList = {
  Favourites: undefined;
  RecipeDetail: { recipeId: string };
};

export type RootTabParamList = {
  RecipesTab: undefined;
  FavouritesTab: undefined;
};
