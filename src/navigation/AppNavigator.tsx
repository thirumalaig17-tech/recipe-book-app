import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  DefaultTheme,
  LinkingOptions,
  NavigationContainer,
  getFocusedRouteNameFromRoute,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { Platform, StyleSheet } from 'react-native';

import { useFavourites } from '../context/FavouritesContext';
import { FavouritesScreen } from '../screens/FavouritesScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { RecipeDetailScreen } from '../screens/RecipeDetailScreen';
import { theme } from '../theme/theme';
import {
  FavouritesStackParamList,
  RecipesStackParamList,
  RootTabParamList,
} from './types';

const RecipesStack = createNativeStackNavigator<RecipesStackParamList>();
const FavouritesStack = createNativeStackNavigator<FavouritesStackParamList>();
const Tab = createBottomTabNavigator<RootTabParamList>();

function RecipesNavigator() {
  return (
    <RecipesStack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.background },
        animation: 'slide_from_right',
      }}
    >
      <RecipesStack.Screen name="Home" component={HomeScreen} />
      <RecipesStack.Screen name="RecipeDetail" component={RecipeDetailScreen} />
    </RecipesStack.Navigator>
  );
}

function FavouritesNavigator() {
  return (
    <FavouritesStack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.background },
        animation: 'slide_from_right',
      }}
    >
      <FavouritesStack.Screen name="Favourites" component={FavouritesScreen} />
      <FavouritesStack.Screen
        name="RecipeDetail"
        component={RecipeDetailScreen}
      />
    </FavouritesStack.Navigator>
  );
}

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: theme.colors.background,
    card: theme.colors.surface,
    text: theme.colors.textPrimary,
    border: theme.colors.border,
    primary: theme.colors.primary,
  },
};

const linking: LinkingOptions<RootTabParamList> = {
  prefixes: ['recipebook://'],
  config: {
    screens: {
      RecipesTab: {
        screens: {
          Home: '',
          RecipeDetail: 'recipe/:recipeId',
        },
      },
      FavouritesTab: {
        screens: {
          Favourites: 'favourites',
          RecipeDetail: 'favourites/recipe/:recipeId',
        },
      },
    },
  },
};

export function AppNavigator() {
  const { favouriteIds } = useFavourites();

  return (
    <NavigationContainer theme={navigationTheme} linking={linking}>
      <Tab.Navigator
        backBehavior="history"
        screenOptions={({ route }) => {
          const focusedRoute = getFocusedRouteNameFromRoute(route);
          const hideTabBar = focusedRoute === 'RecipeDetail';

          return {
            headerShown: false,
            tabBarActiveTintColor:
              route.name === 'FavouritesTab'
                ? theme.colors.favourite
                : theme.colors.primary,
            tabBarInactiveTintColor: theme.colors.textMuted,
            tabBarLabelStyle: styles.tabLabel,
            tabBarItemStyle: styles.tabItem,
            tabBarStyle: hideTabBar ? { display: 'none' } : styles.tabBar,
            tabBarIcon: ({ focused, color, size }) => {
              let iconName: keyof typeof Ionicons.glyphMap;
              if (route.name === 'RecipesTab') {
                iconName = focused ? 'book' : 'book-outline';
              } else {
                iconName = focused ? 'heart' : 'heart-outline';
              }
              return <Ionicons name={iconName} size={size} color={color} />;
            },
          };
        }}
      >
        <Tab.Screen
          name="RecipesTab"
          component={RecipesNavigator}
          options={{
            tabBarLabel: 'Recipes',
            tabBarAccessibilityLabel: 'Recipes tab',
          }}
        />
        <Tab.Screen
          name="FavouritesTab"
          component={FavouritesNavigator}
          options={{
            tabBarLabel: 'Favourites',
            tabBarAccessibilityLabel: 'Favourites tab',
            tabBarBadge:
              favouriteIds.length > 0 ? favouriteIds.length : undefined,
            tabBarBadgeStyle: styles.tabBadge,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    height: Platform.OS === 'ios' ? 90 : 82,
    paddingTop: 8,
    paddingBottom: Platform.OS === 'ios' ? 24 : 12,
    elevation: 10,
    shadowColor: '#1F1B18',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
  },
  tabItem: {
    paddingVertical: 4,
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '700',
    marginTop: 2,
    marginBottom: 4,
  },
  tabBadge: {
    backgroundColor: theme.colors.favourite,
    color: theme.colors.textOnPrimary,
    fontSize: 11,
    fontWeight: '700',
    minWidth: 19,
    height: 19,
    lineHeight: 18,
  },
});
