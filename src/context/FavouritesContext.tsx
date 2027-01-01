import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

const STORAGE_KEY = '@recipe_book_favourites_v1';

interface FavouritesContextValue {
  favouriteIds: string[];
  isLoaded: boolean;
  isFavourite: (id: string) => boolean;
  toggleFavourite: (id: string) => void;
  clearFavourites: () => void;
}

const FavouritesContext = createContext<FavouritesContextValue | undefined>(
  undefined
);

export function FavouritesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [favouriteIds, setFavouriteIds] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!active || !raw) return;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setFavouriteIds(parsed.filter((item): item is string => typeof item === 'string'));
        }
      })
      .catch(() => {
        // Ignore storage errors so the app stays usable.
      })
      .finally(() => {
        if (active) setIsLoaded(true);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(favouriteIds)).catch(() => {
      // Ignore persistence failures on restricted environments.
    });
  }, [favouriteIds, isLoaded]);

  const isFavourite = useCallback(
    (id: string) => favouriteIds.includes(id),
    [favouriteIds]
  );

  const toggleFavourite = useCallback((id: string) => {
    setFavouriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const clearFavourites = useCallback(() => {
    setFavouriteIds([]);
  }, []);

  const value = useMemo(
    () => ({
      favouriteIds,
      isLoaded,
      isFavourite,
      toggleFavourite,
      clearFavourites,
    }),
    [favouriteIds, isLoaded, isFavourite, toggleFavourite, clearFavourites]
  );

  return (
    <FavouritesContext.Provider value={value}>
      {children}
    </FavouritesContext.Provider>
  );
}

export function useFavourites(): FavouritesContextValue {
  const ctx = useContext(FavouritesContext);
  if (!ctx) {
    throw new Error('useFavourites must be used within a FavouritesProvider');
  }
  return ctx;
}
