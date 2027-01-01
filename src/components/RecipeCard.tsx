import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';

import { Recipe } from '../data/recipes';
import { CATEGORY_COLORS, theme } from '../theme/theme';
import { RecipeImage } from './RecipeImage';

interface RecipeCardProps {
  recipe: Recipe;
  isFavourite: boolean;
  onPress: () => void;
  onToggleFavourite: () => void;
  style?: StyleProp<ViewStyle>;
}

export function RecipeCard({
  recipe,
  isFavourite,
  onPress,
  onToggleFavourite,
  style,
}: RecipeCardProps) {
  const categoryStyle = CATEGORY_COLORS[recipe.category] ?? {
    bg: theme.colors.primaryLight,
    text: theme.colors.primaryDark,
  };

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Open recipe ${recipe.name}, ${recipe.category}, ${recipe.time}`}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
        style,
      ]}
    >
      <View style={styles.imageContainer}>
        <RecipeImage
          uri={recipe.imageUrl}
          alt={recipe.name}
          style={styles.image}
          compact
        />

        <View
          style={[styles.categoryPill, { backgroundColor: categoryStyle.bg }]}
        >
          <Text
            style={[styles.categoryText, { color: categoryStyle.text }]}
            numberOfLines={1}
          >
            {recipe.category}
          </Text>
        </View>

        <Pressable
          onPress={(event) => {
            event.stopPropagation();
            onToggleFavourite();
          }}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={
            isFavourite
              ? `Remove ${recipe.name} from favourites`
              : `Add ${recipe.name} to favourites`
          }
          style={({ pressed }) => [
            styles.favouriteButton,
            pressed && styles.favouritePressed,
          ]}
        >
          <Ionicons
            name={isFavourite ? 'heart' : 'heart-outline'}
            size={20}
            color={isFavourite ? theme.colors.favourite : theme.colors.textPrimary}
          />
        </Pressable>
      </View>

      <View style={styles.content}>
        <Text
          style={styles.title}
          numberOfLines={2}
          ellipsizeMode="tail"
        >
          {recipe.name}
        </Text>

        <Text
          style={styles.description}
          numberOfLines={2}
          ellipsizeMode="tail"
        >
          {recipe.description}
        </Text>

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons
              name="time-outline"
              size={15}
              color={theme.colors.primary}
            />
            <Text style={styles.metaText} numberOfLines={1}>
              {recipe.time}
            </Text>
          </View>

          <View style={styles.metaDivider} />

          <View style={styles.metaItem}>
            <Ionicons
              name="people-outline"
              size={15}
              color={theme.colors.accent}
            />
            <Text style={styles.metaText} numberOfLines={1}>
              {recipe.servings} servings
            </Text>
          </View>

          <View style={styles.chevronWrap}>
            <Ionicons
              name="chevron-forward"
              size={16}
              color={theme.colors.textMuted}
            />
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: 'hidden',
    ...theme.shadow.card,
  },
  cardPressed: {
    opacity: 0.94,
    transform: [{ scale: 0.99 }],
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 176,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  categoryPill: {
    position: 'absolute',
    top: theme.spacing.md,
    left: theme.spacing.md,
    paddingHorizontal: theme.spacing.sm + 2,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.radius.full,
  },
  categoryText: {
    ...theme.typography.badge,
  },
  favouriteButton: {
    position: 'absolute',
    top: theme.spacing.sm + 2,
    right: theme.spacing.sm + 2,
    width: 38,
    height: 38,
    borderRadius: theme.radius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadow.subtle,
  },
  favouritePressed: {
    transform: [{ scale: 0.9 }],
  },
  content: {
    padding: theme.spacing.lg,
    gap: theme.spacing.xs + 2,
    minWidth: 0,
  },
  title: {
    ...theme.typography.cardTitle,
    color: theme.colors.textPrimary,
    flexShrink: 1,
  },
  description: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    flexShrink: 1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.xs,
    gap: theme.spacing.sm,
    minWidth: 0,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flexShrink: 1,
  },
  metaDivider: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.colors.borderStrong,
  },
  metaText: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    fontWeight: '600',
    flexShrink: 1,
  },
  chevronWrap: {
    marginLeft: 'auto',
    width: 26,
    height: 26,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
