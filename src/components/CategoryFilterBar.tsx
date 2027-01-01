import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { FilterCategory } from '../data/recipes';
import { theme } from '../theme/theme';

interface CategoryFilterBarProps {
  categories: FilterCategory[];
  selectedCategory: FilterCategory;
  onSelectCategory: (category: FilterCategory) => void;
  counts: Record<FilterCategory, number>;
}

export function CategoryFilterBar({
  categories,
  selectedCategory,
  onSelectCategory,
  counts,
}: CategoryFilterBarProps) {
  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        accessibilityRole="tablist"
      >
        {categories.map((category) => {
          const isSelected = category === selectedCategory;
          const count = counts[category] ?? 0;

          return (
            <Pressable
              key={category}
              onPress={() => onSelectCategory(category)}
              accessibilityRole="tab"
              accessibilityState={{ selected: isSelected }}
              accessibilityLabel={`${category}, ${count} recipes`}
              style={({ pressed }) => [
                styles.chip,
                isSelected ? styles.chipActive : styles.chipInactive,
                pressed && styles.chipPressed,
              ]}
            >
              <Text
                style={[
                  styles.chipLabel,
                  isSelected ? styles.chipLabelActive : styles.chipLabelInactive,
                ]}
              >
                {category}
              </Text>
              <View
                style={[
                  styles.countBadge,
                  isSelected
                    ? styles.countBadgeActive
                    : styles.countBadgeInactive,
                ]}
              >
                <Text
                  style={[
                    styles.countText,
                    isSelected
                      ? styles.countTextActive
                      : styles.countTextInactive,
                  ]}
                >
                  {count}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: theme.spacing.md,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.lg,
    gap: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs + 2,
    paddingVertical: theme.spacing.sm,
    paddingLeft: theme.spacing.md + 2,
    paddingRight: theme.spacing.sm + 2,
    borderRadius: theme.radius.full,
    borderWidth: 1,
  },
  chipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
    ...theme.shadow.subtle,
  },
  chipInactive: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
  },
  chipPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  chipLabel: {
    ...theme.typography.caption,
    fontWeight: '700',
  },
  chipLabelActive: {
    color: theme.colors.textOnPrimary,
  },
  chipLabelInactive: {
    color: theme.colors.textPrimary,
  },
  countBadge: {
    minWidth: 22,
    height: 20,
    paddingHorizontal: 6,
    borderRadius: theme.radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countBadgeActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.24)',
  },
  countBadgeInactive: {
    backgroundColor: theme.colors.surfaceMuted,
  },
  countText: {
    fontSize: 11,
    fontWeight: '700',
  },
  countTextActive: {
    color: theme.colors.textOnPrimary,
  },
  countTextInactive: {
    color: theme.colors.textSecondary,
  },
});
