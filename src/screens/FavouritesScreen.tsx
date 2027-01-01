import { Ionicons } from '@expo/vector-icons';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { CompositeNavigationProp, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useMemo } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState } from '../components/EmptyState';
import { RecipeCard } from '../components/RecipeCard';
import { useFavourites } from '../context/FavouritesContext';
import { RECIPES, Recipe } from '../data/recipes';
import {
  FavouritesStackParamList,
  RootTabParamList,
} from '../navigation/types';
import { theme } from '../theme/theme';

type FavouritesNavProp = CompositeNavigationProp<
  NativeStackNavigationProp<FavouritesStackParamList, 'Favourites'>,
  BottomTabNavigationProp<RootTabParamList>
>;

export function FavouritesScreen() {
  const navigation = useNavigation<FavouritesNavProp>();
  const { width } = useWindowDimensions();
  const { favouriteIds, toggleFavourite } = useFavourites();

  const numColumns = width >= theme.layout.twoColumnBreakpoint ? 2 : 1;

  const favouriteRecipes = useMemo(
    () => RECIPES.filter((recipe) => favouriteIds.includes(recipe.id)),
    [favouriteIds]
  );

  const renderHeader = () => (
    <View style={styles.headerBlock}>
      <View style={styles.topRow}>
        <View style={styles.brandGroup}>
          <View style={styles.iconWrap}>
            <Ionicons
              name="heart"
              size={20}
              color={theme.colors.textOnPrimary}
            />
          </View>
          <View style={styles.titleBlock}>
            <Text style={styles.eyebrow}>SAVED COLLECTION</Text>
            <Text style={styles.title}>Favourites</Text>
          </View>
        </View>

        {favouriteRecipes.length > 0 && (
          <View style={styles.countPill}>
            <Text style={styles.countText}>
              {favouriteRecipes.length} saved
            </Text>
          </View>
        )}
      </View>

      {favouriteRecipes.length > 0 && (
        <Text style={styles.subtitle}>
          Your hand-picked recipes, saved locally on this device.
        </Text>
      )}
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
        isFavourite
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
        key={`favourites-grid-${numColumns}`}
        data={favouriteRecipes}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        renderItem={renderItem}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={
          <EmptyState
            icon="heart-outline"
            iconColor={theme.colors.favourite}
            iconBgColor={theme.colors.favouriteLight}
            title="No favourites yet"
            message="Tap the heart icon on any recipe you love to save it here for quick access anytime."
            actionLabel="Explore Recipes"
            onAction={() =>
              navigation.navigate('RecipesTab', { screen: 'Home' })
            }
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
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
  },
  brandGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    flex: 1,
    minWidth: 0,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.favourite,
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
    color: theme.colors.favourite,
  },
  title: {
    ...theme.typography.heroTitle,
    color: theme.colors.textPrimary,
  },
  countPill: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs + 2,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.favouriteLight,
  },
  countText: {
    ...theme.typography.badge,
    color: theme.colors.favourite,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.sm + 2,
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
