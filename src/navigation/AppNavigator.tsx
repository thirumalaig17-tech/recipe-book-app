import { Ionicons } from '@expo/vector-icons';
import {
  BottomTabBarProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import {
  DefaultTheme,
  LinkingOptions,
  NavigationContainer,
  getFocusedRouteNameFromRoute,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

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

function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { favouriteIds } = useFavourites();

  const currentRoute = state.routes[state.index];
  const focusedNestedRoute = getFocusedRouteNameFromRoute(currentRoute);
  if (focusedNestedRoute === 'RecipeDetail') {
    return null;
  }

  return (
    <View
      style={[
        styles.tabBar,
        { paddingBottom: Math.max(insets.bottom, 10) },
      ]}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;
        const isFavourites = route.name === 'FavouritesTab';
        const label = isFavourites ? 'Favourites' : 'Recipes';
        const activeColor = isFavourites
          ? theme.colors.favourite
          : theme.colors.primary;
        const activePillBg = isFavourites
          ? theme.colors.favouriteLight
          : theme.colors.primaryLight;
        const iconName: keyof typeof Ionicons.glyphMap = isFavourites
          ? isFocused
            ? 'heart'
            : 'heart-outline'
          : isFocused
          ? 'book'
          : 'book-outline';

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            accessibilityRole="tab"
            accessibilityState={{ selected: isFocused }}
            accessibilityLabel={
              options.tabBarAccessibilityLabel ?? `${label} tab`
            }
            style={({ pressed }) => [
              styles.tabItem,
              pressed && styles.tabPressed,
            ]}
          >
            <View
              style={[
                styles.iconPill,
                isFocused && { backgroundColor: activePillBg },
              ]}
            >
              <Ionicons
                name={iconName}
                size={21}
                color={isFocused ? activeColor : theme.colors.textMuted}
              />
              {isFavourites && favouriteIds.length > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>
                    {favouriteIds.length > 99 ? '99+' : favouriteIds.length}
                  </Text>
                </View>
              )}
            </View>
            <Text
              style={[
                styles.tabLabel,
                { color: isFocused ? activeColor : theme.colors.textMuted },
              ]}
              numberOfLines={1}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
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
  return (
    <NavigationContainer theme={navigationTheme} linking={linking}>
      <Tab.Navigator
        backBehavior="history"
        tabBar={(props) => <CustomTabBar {...props} />}
        screenOptions={{
          headerShown: false,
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
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: 8,
    paddingHorizontal: theme.spacing.lg,
    elevation: 10,
    shadowColor: '#1F1B18',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 2,
  },
  tabPressed: {
    opacity: 0.75,
  },
  iconPill: {
    position: 'relative',
    minWidth: 52,
    height: 32,
    borderRadius: theme.radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '700',
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: 4,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 5,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.favourite,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: theme.colors.surface,
  },
  badgeText: {
    color: theme.colors.textOnPrimary,
    fontSize: 10,
    lineHeight: 12,
    fontWeight: '800',
  },
});
