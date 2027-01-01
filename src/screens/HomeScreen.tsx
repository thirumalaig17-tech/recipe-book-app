import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryFilterBar } from '../components/CategoryFilterBar';
import { EmptyState } from '../components/EmptyState';
import { RecipeCard } from '../components/RecipeCard';
import { useFavourites } from '../context/FavouritesContext';
import {
  CATEGORIES,
  FilterCategory,
  RECIPES,
  Recipe,
} from '../data/recipes';
import { RecipesStackParamList } from '../navigation/types';
import { theme } from '../theme/theme';

type HomeNavProp = NativeStackNavigationProp<RecipesStackParamList, 'Home'>;

export function HomeScreen() {
  const navigation = useNavigation<HomeNavProp>();
  const { width } = useWindowDimensions();
  const { isFavourite, toggleFavourite } = useFavourites();
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>('All');

  const numColumns = width >= theme.layout.twoColumnBreakpoint ? 2 : 1;

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterCategory, number> = {
      All: RECIPES.length,
      Breakfast: 0,
      Lunch: 0,
      Dinner: 0,
      Snacks: 0,
      Dessert: 0,
    };
    for (const recipe of RECIPES) {
      counts[recipe.category] = (counts[recipe.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredRecipes = useMemo(() => {
    if (selectedCategory === 'All') return RECIPES;
    return RECIPES.filter((recipe) => recipe.category === selectedCategory);
  }, [selectedCategory]);

  const renderHeader = () => (
    <View style={styles.headerBlock}>
      <View style={styles.topRow}>
        <View style={styles.brandGroup}>
          <View style={styles.brandIcon}>
            <Ionicons name="restaurant" size={20} color={theme.colors.textOnPrimary} />
          </View>
          <View style={styles.titleBlock}>
            <Text style={styles.eyebrow}>HOME KITCHEN</Text>
            <Text style={styles.title}>Recipe Book</Text>
          </View>
        </View>

        <View style={styles.totalPill}>
          <Text style={styles.totalPillText}>
            {filteredRecipes.length}{' '}
            {filteredRecipes.length === 1 ? 'recipe' : 'recipes'}
          </Text>
        </View>
      </View>

      <Text style={styles.subtitle}>
        Tap any dish to explore ingredients, step-by-step instructions, and save
        your favourites.
      </Text>

      <CategoryFilterBar
        categories={CATEGORIES}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        counts={categoryCounts}
      />
    </View>
  );

  const renderItem = ({ item }: { item: Recipe }) => (
    <View
      style={[
        styles.cardSlot,
        numColumns === 2 && styles.cardSlotGrid,
      ]}
    >
      <RecipeCard
        recipe={item}
        isFavourite={isFavourite(item.id)}
        onPress={() =>
          navigation.navigate('RecipeDetail', { recipeId: item.id })
        }
        onToggleFavourite={() => toggleFavourite(item.id)}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <FlatList
        key={`recipes-grid-${numColumns}`}
        data={filteredRecipes}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        renderItem={renderItem}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={
          <EmptyState
            icon="search-outline"
            title="No recipes found"
            message={`There are no recipes under ${selectedCategory} right now.`}
            actionLabel="Show All Recipes"
            onAction={() => setSelectedCategory('All')}
          />
        }
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={numColumns === 2 ? styles.columnWrapper : undefined}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  listContent: {
    paddingBottom: theme.spacing.xxl,
    flexGrow: 1,
    width: '100%',
    maxWidth: theme.layout.maxContentWidth,
    alignSelf: 'center',
  },
  headerBlock: {
    paddingTop: theme.spacing.lg,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  brandGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    flex: 1,
    minWidth: 0,
  },
  brandIcon: {
    width: 44,
    height: 44,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadow.subtle,
  },
  titleBlock: {
    flex: 1,
    minWidth: 0,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.1,
    color: theme.colors.primary,
  },
  title: {
    ...theme.typography.heroTitle,
    color: theme.colors.textPrimary,
  },
  totalPill: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs + 2,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.surfaceMuted,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  totalPillText: {
    ...theme.typography.badge,
    color: theme.colors.textSecondary,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    paddingHorizontal: theme.spacing.lg,
    marginTop: theme.spacing.sm + 2,
    marginBottom: theme.spacing.lg,
  },
  columnWrapper: {
    paddingHorizontal: theme.spacing.lg,
    gap: theme.spacing.lg,
  },
  cardSlot: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  cardSlotGrid: {
    flex: 1,
    paddingHorizontal: 0,
  },
});
