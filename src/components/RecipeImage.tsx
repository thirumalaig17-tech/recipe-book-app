import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ImageStyle,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';

import { theme } from '../theme/theme';

interface RecipeImageProps {
  uri: string;
  alt: string;
  style?: StyleProp<ViewStyle>;
  imageStyle?: StyleProp<ImageStyle>;
  compact?: boolean;
}

type ImageStatus = 'loading' | 'loaded' | 'error';

export function RecipeImage({
  uri,
  alt,
  style,
  imageStyle,
  compact = false,
}: RecipeImageProps) {
  const trimmedUri = uri?.trim() ?? '';
  const hasValidScheme = /^https?:\/\//i.test(trimmedUri);
  const [status, setStatus] = useState<ImageStatus>(
    hasValidScheme ? 'loading' : 'error'
  );

  useEffect(() => {
    setStatus(hasValidScheme ? 'loading' : 'error');
  }, [trimmedUri, hasValidScheme]);

  return (
    <View style={[styles.container, style]} accessibilityLabel={alt}>
      {hasValidScheme && status !== 'error' && (
        <Image
          source={{ uri: trimmedUri }}
          style={[styles.image, imageStyle, status === 'loading' && styles.hiddenImage]}
          resizeMode="cover"
          accessibilityLabel={alt}
          onLoadStart={() => {
            setStatus((prev) => (prev === 'loaded' ? prev : 'loading'));
          }}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
        />
      )}

      {status === 'loading' && (
        <View style={styles.placeholder} testID="recipe-image-loading">
          <ActivityIndicator size={compact ? 'small' : 'large'} color={theme.colors.primary} />
          {!compact && (
            <Text style={styles.placeholderText}>Loading recipe photo…</Text>
          )}
        </View>
      )}

      {status === 'error' && (
        <View style={styles.placeholder} testID="recipe-image-fallback">
          <View style={[styles.iconCircle, compact && styles.iconCircleCompact]}>
            <Ionicons
              name="restaurant-outline"
              size={compact ? 22 : 34}
              color={theme.colors.placeholderIcon}
            />
          </View>
          <Text style={styles.placeholderText}>
            {compact ? 'No photo' : 'Photo unavailable'}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.placeholderBg,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  hiddenImage: {
    opacity: 0,
  },
  placeholder: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: theme.colors.placeholderBg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.md,
    gap: theme.spacing.xs,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.xs,
  },
  iconCircleCompact: {
    width: 44,
    height: 44,
  },
  placeholderText: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
});
