import { Ionicons } from '@expo/vector-icons';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback, useEffect, useState } from 'react';
import {
  BackHandler,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState } from '../components/EmptyState';
import { RecipeImage } from '../components/RecipeImage';
import { useFavourites } from '../context/FavouritesContext';
import { getRecipeById } from '../data/recipes';
import { RecipesStackParamList } from '../navigation/types';
import { CATEGORY_COLORS, theme } from '../theme/theme';

type DetailRouteProp = RouteProp<RecipesStackParamList, 'RecipeDetail'>;
type DetailNavProp = NativeStackNavigationProp<
  RecipesStackParamList,
  'RecipeDetail'
>;

export function RecipeDetailScreen() {
  const route = useRoute<DetailRouteProp>();
  const navigation = useNavigation<DetailNavProp>();
  const { isFavourite, toggleFavourite } = useFavourites();
  const [checkedIngredients, setCheckedIngredients] = useState<number[]>([]);

  const recipe = getRecipeById(route.params.recipeId);

  const handleGoBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return true;
    }
    navigation.navigate('Home');
    return true;
  }, [navigation]);

  useEffect(() => {
    if (Platform.OS !== 'android') return undefined;
    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      handleGoBack
    );
    return () => subscription.remove();
  }, [handleGoBack]);

  useEffect(() => {
    setCheckedIngredients([]);
  }, [route.params.recipeId]);

  const toggleIngredient = (index: number) => {
    setCheckedIngredients((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  if (!recipe) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <EmptyState
          icon="alert-circle-outline"
          title="Recipe not found"
          message="This recipe could not be loaded. Head back to explore all recipes."
          actionLabel="Go Back"
          onAction={handleGoBack}
        />
      </SafeAreaView>
    );
  }

  const saved = isFavourite(recipe.id);
  const categoryStyle = CATEGORY_COLORS[recipe.category] ?? {
    bg: theme.colors.primaryLight,
    text: theme.colors.primaryDark,
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroWrapper}>
          <RecipeImage
            uri={recipe.imageUrl}
            alt={recipe.name}
            style={styles.heroImage}
          />

          <SafeAreaView edges={['top']} style={styles.heroOverlayBar}>
            <Pressable
              onPress={handleGoBack}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Go back"
              style={({ pressed }) => [
                styles.circleAction,
                pressed && styles.circlePressed,
              ]}
            >
              <Ionicons
                name="arrow-back"
                size={22}
                color={theme.colors.textPrimary}
              />
            </Pressable>

            <Pressable
              onPress={() => toggleFavourite(recipe.id)}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel={
                saved ? 'Remove from favourites' : 'Save to favourites'
              }
              style={({ pressed }) => [
                styles.circleAction,
                pressed && styles.circlePressed,
              ]}
            >
              <Ionicons
                name={saved ? 'heart' : 'heart-outline'}
                size={22}
                color={saved ? theme.colors.favourite : theme.colors.textPrimary}
              />
            </Pressable>
          </SafeAreaView>
        </View>

        <View style={styles.sheet}>
          <View style={styles.badgeRow}>
            <View
              style={[styles.categoryChip, { backgroundColor: categoryStyle.bg }]}
            >
              <Text style={[styles.categoryText, { color: categoryStyle.text }]}>
                {recipe.category}
              </Text>
            </View>
            {saved && (
              <View style={styles.savedChip}>
                <Ionicons
                  name="heart"
                  size={13}
                  color={theme.colors.favourite}
                />
                <Text style={styles.savedText}>Saved</Text>
              </View>
            )}
          </View>

          <Text style={styles.title}>{recipe.name}</Text>
          <Text style={styles.description}>{recipe.description}</Text>

          <View style={styles.statsCard}>
            <View style={styles.statItem}>
              <Ionicons
                name="time-outline"
                size={20}
                color={theme.colors.primary}
              />
              <Text style={styles.statValue}>{recipe.time}</Text>
              <Text style={styles.statLabel}>Cook Time</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Ionicons
                name="people-outline"
                size={20}
                color={theme.colors.accent}
              />
              <Text style={styles.statValue}>{recipe.servings}</Text>
              <Text style={styles.statLabel}>Servings</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Ionicons
                name="flame-outline"
                size={20}
                color={theme.colors.primaryDark}
              />
              <Text style={styles.statValue}>{recipe.difficulty}</Text>
              <Text style={styles.statLabel}>Difficulty</Text>
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Ingredients</Text>
              <Text style={styles.sectionCount}>
                {checkedIngredients.length}/{recipe.ingredients.length} ready
              </Text>
            </View>
            <Text style={styles.sectionHint}>
              Tap an ingredient to check it off as you prep.
            </Text>

            <View style={styles.ingredientsList}>
              {recipe.ingredients.map((ingredient, index) => {
                const checked = checkedIngredients.includes(index);
                return (
                  <Pressable
                    key={`${recipe.id}-ing-${index}`}
                    onPress={() => toggleIngredient(index)}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked }}
                    accessibilityLabel={ingredient}
                    style={({ pressed }) => [
                      styles.ingredientRow,
                      checked && styles.ingredientRowChecked,
                      pressed && styles.ingredientPressed,
                    ]}
                  >
                    <View
                      style={[
                        styles.checkbox,
                        checked && styles.checkboxChecked,
                      ]}
                    >
                      {checked && (
                        <Ionicons
                          name="checkmark"
                          size={14}
                          color={theme.colors.textOnPrimary}
                        />
                      )}
                    </View>
                    <Text
                      style={[
                        styles.ingredientText,
                        checked && styles.ingredientTextChecked,
                      ]}
                    >
                      {ingredient}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Instructions</Text>
              <Text style={styles.sectionCount}>
                {recipe.steps.length} steps
              </Text>
            </View>

            <View style={styles.stepsList}>
              {recipe.steps.map((step, index) => (
                <View key={`${recipe.id}-step-${index}`} style={styles.stepRow}>
                  <View style={styles.stepNumber}>
                    <Text style={styles.stepNumberText}>{index + 1}</Text>
                  </View>
                  <Text style={styles.stepText}>{step}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.bottomActions}>
            <Pressable
              onPress={() => toggleFavourite(recipe.id)}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.favActionButton,
                saved ? styles.favActionSaved : styles.favActionDefault,
                pressed && styles.actionPressed,
              ]}
            >
              <Ionicons
                name={saved ? 'heart' : 'heart-outline'}
                size={20}
                color={
                  saved ? theme.colors.favourite : theme.colors.textOnPrimary
                }
              />
              <Text
                style={[
                  styles.favActionText,
                  saved
                    ? styles.favActionTextSaved
                    : styles.favActionTextDefault,
                ]}
              >
                {saved ? 'Saved in Favourites' : 'Save to Favourites'}
              </Text>
            </Pressable>

            <Pressable
              onPress={handleGoBack}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.backFooterButton,
                pressed && styles.actionPressed,
              ]}
            >
              <Ionicons
                name="arrow-back"
                size={18}
                color={theme.colors.textPrimary}
              />
              <Text style={styles.backFooterText}>Back to Recipes</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing.xxl,
    width: '100%',
    maxWidth: theme.layout.maxContentWidth,
    alignSelf: 'center',
  },
  heroWrapper: {
    position: 'relative',
    width: '100%',
    height: 290,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlayBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
  },
  circleAction: {
    width: 44,
    height: 44,
    borderRadius: theme.radius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadow.card,
  },
  circlePressed: {
    transform: [{ scale: 0.92 }],
  },
  sheet: {
    backgroundColor: theme.colors.background,
    borderTopLeftRadius: theme.radius.xl,
    borderTopRightRadius: theme.radius.xl,
    marginTop: -24,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.xl,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  categoryChip: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs + 2,
    borderRadius: theme.radius.full,
  },
  categoryText: {
    ...theme.typography.badge,
  },
  savedChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs + 2,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.favouriteLight,
  },
  savedText: {
    ...theme.typography.badge,
    color: theme.colors.favourite,
  },
  title: {
    ...theme.typography.detailTitle,
    color: theme.colors.textPrimary,
    flexShrink: 1,
    marginBottom: theme.spacing.sm,
  },
  description: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xl,
  },
  statsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingVertical: theme.spacing.lg,
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.xxl,
    ...theme.shadow.subtle,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: theme.colors.border,
  },
  statValue: {
    ...theme.typography.bodyMedium,
    color: theme.colors.textPrimary,
  },
  statLabel: {
    fontSize: 12,
    color: theme.colors.textMuted,
    fontWeight: '500',
  },
  section: {
    marginBottom: theme.spacing.xxl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.xs,
  },
  sectionTitle: {
    ...theme.typography.sectionTitle,
    color: theme.colors.textPrimary,
  },
  sectionCount: {
    ...theme.typography.caption,
    color: theme.colors.primary,
    fontWeight: '700',
  },
  sectionHint: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
    marginBottom: theme.spacing.md,
  },
  ingredientsList: {
    gap: theme.spacing.sm,
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md,
  },
  ingredientRowChecked: {
    backgroundColor: theme.colors.accentLight,
    borderColor: '#B7DEC6',
  },
  ingredientPressed: {
    opacity: 0.85,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: theme.colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
    flexShrink: 0,
  },
  checkboxChecked: {
    backgroundColor: theme.colors.accent,
    borderColor: theme.colors.accent,
  },
  ingredientText: {
    ...theme.typography.body,
    color: theme.colors.textPrimary,
    flex: 1,
    flexShrink: 1,
  },
  ingredientTextChecked: {
    color: theme.colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  stepsList: {
    gap: theme.spacing.md,
    marginTop: theme.spacing.sm,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
  },
  stepNumber: {
    width: 30,
    height: 30,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: 1,
  },
  stepNumberText: {
    ...theme.typography.badge,
    color: theme.colors.primaryDark,
    fontSize: 13,
  },
  stepText: {
    ...theme.typography.body,
    color: theme.colors.textPrimary,
    flex: 1,
    flexShrink: 1,
  },
  bottomActions: {
    gap: theme.spacing.md,
  },
  favActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
    paddingVertical: theme.spacing.md + 3,
    borderRadius: theme.radius.full,
    borderWidth: 1,
  },
  favActionDefault: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
    ...theme.shadow.subtle,
  },
  favActionSaved: {
    backgroundColor: theme.colors.favouriteLight,
    borderColor: '#FECDD3',
  },
  favActionText: {
    ...theme.typography.bodyMedium,
  },
  favActionTextDefault: {
    color: theme.colors.textOnPrimary,
  },
  favActionTextSaved: {
    color: theme.colors.favourite,
  },
  backFooterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
    paddingVertical: theme.spacing.md + 1,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.borderStrong,
  },
  backFooterText: {
    ...theme.typography.bodyMedium,
    color: theme.colors.textPrimary,
  },
  actionPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.985 }],
  },
});
