# Recipe Book App with Multiple Screens

A clean, responsive **Recipe Book** mobile app built with **React Native (Expo SDK 58)**, **TypeScript**, and **React Navigation v7**.

Browse **10 local recipes** from a JSON dataset, filter by meal category, open rich step-by-step recipe detail screens with interactive ingredient checklists, save favourites locally with **AsyncStorage**, and navigate smoothly with bottom tabs and full hardware back-button support.

---

## Screenshots

> Every screenshot below is rendered directly from the compiled Expo production web build (`npx expo export --platform web`) at mobile viewport (`390 × 844`) via GitHub Actions.

| Home Screen (All Recipes) | Filtered by Category (`Breakfast`) |
| :---: | :---: |
| ![Home Screen](screenshots/01-home-screen.png) | ![Filtered Breakfast](screenshots/02-home-filtered-breakfast.png) |

| Recipe Detail Screen (Long Name Wrapping) | Favourites Screen (Empty State) |
| :---: | :---: |
| ![Recipe Detail](screenshots/03-recipe-detail.png) | ![Empty Favourites](screenshots/04-favourites-empty.png) |

| Favourites Screen (Saved Recipes + Badge) | Image Error Fallback Placeholder |
| :---: | :---: |
| ![Saved Favourites](screenshots/05-favourites-saved.png) | ![Image Fallback](screenshots/06-image-fallback.png) |

---

## Tech Stack

- **Framework:** [React Native](https://reactnative.dev/) (`0.88.2`) with [Expo SDK 58](https://docs.expo.dev/) (`~58.1.5`)
- **Language:** TypeScript (`~6.0.3`, strict mode)
- **Navigation:** `@react-navigation/native`, `@react-navigation/bottom-tabs`, `@react-navigation/native-stack`, `react-native-screens`
- **Persistence:** `@react-native-async-storage/async-storage` (saves favourites locally on device)
- **Icons:** `@expo/vector-icons` (`Ionicons`)
- **Safe Area & Web:** `react-native-safe-area-context`, `react-native-web`, `@expo/metro-runtime`

---

## Features & Requirements Checklist

- [x] **Local JSON Data (`src/data/recipes.json`):** 10 complete recipes with `id`, `name`, `imageUrl`, `time`, `servings`, `difficulty`, `category`, `description`, `ingredients`, and `steps`.
- [x] **Home Screen (`src/screens/HomeScreen.tsx`):** Scrollable recipe cards (1 column on phones, 2-column grid on tablets/wide screens).
- [x] **Recipe Detail Screen (`src/screens/RecipeDetailScreen.tsx`):** Full photo, wrapped title, metadata stats, tappable ingredients checklist, numbered cooking steps, favourite toggle, and clear back navigation.
- [x] **Category Filter Chips (`src/components/CategoryFilterBar.tsx`):** Horizontal scrollable chips (`All`, `Breakfast`, `Lunch`, `Dinner`, `Snacks`, `Dessert`) with live counts.
- [x] **Favourites Screen & Bottom Navigation Bar (`src/screens/FavouritesScreen.tsx` & `src/navigation/AppNavigator.tsx`):** Two tabs (`Recipes` and `Favourites`) with a live saved count badge.
- [x] **Friendly Empty State (`src/components/EmptyState.tsx`):** Warm message and **Explore Recipes** button shown when no favourites are saved yet.
- [x] **Phone Back Button Returns to Previous Screen:** Nested stacks inside each tab + `backBehavior="history"` + explicit Android `BackHandler` + web linking config.
- [x] **Long Recipe Names Never Overflow:** Tested with `"Slow-Simmered Hyderabadi Spiced Biryani with Saffron, Fresh Mint & Caramelized Onions"` using `numberOfLines={2}`, `ellipsizeMode="tail"`, `flexShrink: 1`, and automated horizontal overflow assertions in CI.
- [x] **Image Loading & Error Placeholders (`src/components/RecipeImage.tsx`):** Displays a loading spinner while fetching and a clean `"No photo"` / `"Photo unavailable"` placeholder if an image fails or is missing.

---

## Project Structure

```text
recipe-book-app/
├── assets/
│   └── icon.png                       # Custom Recipe Book app icon
├── screenshots/                       # Verified screenshots of every screen
│   ├── 01-home-screen.png
│   ├── 02-home-filtered-breakfast.png
│   ├── 03-recipe-detail.png
│   ├── 04-favourites-empty.png
│   ├── 05-favourites-saved.png
│   └── 06-image-fallback.png
├── src/
│   ├── components/
│   │   ├── CategoryFilterBar.tsx      # Horizontal category filter chips
│   │   ├── EmptyState.tsx             # Friendly empty state card with CTA
│   │   ├── RecipeCard.tsx             # Overflow-safe recipe card with heart toggle
│   │   └── RecipeImage.tsx            # Loading spinner + error fallback image
│   ├── context/
│   │   └── FavouritesContext.tsx      # Global favourites state + AsyncStorage
│   ├── data/
│   │   ├── recipes.json               # 10 local recipes dataset
│   │   └── recipes.ts                 # Typed helpers & categories
│   ├── navigation/
│   │   ├── AppNavigator.tsx           # Bottom Tabs + nested Native Stacks
│   │   └── types.ts                   # Strongly typed route params
│   ├── screens/
│   │   ├── FavouritesScreen.tsx       # Saved favourites + empty state
│   │   ├── HomeScreen.tsx             # Recipe list/grid + category filters
│   │   └── RecipeDetailScreen.tsx     # Full recipe detail + back button
│   └── theme/
│       └── theme.ts                   # Centralized colors, spacing & typography
├── .github/workflows/ci.yml           # Typecheck, Android/Web export & screenshot verification
├── App.tsx                            # Root app entry
├── app.json                           # Expo configuration
├── index.ts                           # Expo root registration
├── package.json
└── tsconfig.json
```

---

## How to Run Locally

### Prerequisites

- **Node.js** `>= 22` — [Download Node.js](https://nodejs.org/)
- **Git** — [Download Git](https://git-scm.com/)
- *(Optional)* **Expo Go** app on Android/iOS to scan the QR code and test directly on your phone

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/thirumalaig17-tech/recipe-book-app.git
cd recipe-book-app

# 2. Install dependencies
npm install

# 3. Start Expo dev server
npx expo start
```

- Press **`w`** to open in the browser
- Press **`a`** to open on an Android Emulator
- Scan the **QR code** with Expo Go on your physical phone

### Verification Commands

```bash
npm run typecheck       # TypeScript strict type checking
npm run export:android  # Verify Android JavaScript bundle compiles cleanly
npm run export:web      # Build static web bundle
```

---

## Image Attribution

Recipe photos are loaded via HTTPS URLs from [TheMealDB](https://www.themealdb.com/) open meal database, with automatic loading and error fallback placeholders handled inside `RecipeImage.tsx`.
