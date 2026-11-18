**Name: Jason Lewis**
**Student number: ST10507997**
**Group: Group One**

# Changelog

All notable changes made to **Chef's Menu Manager** between **Part 2** and **Part 3 (Final POE)** are documented below.

## [3.0.0] - 2026-11-18 (POE Part 3: Enhancing & Completing the Application)

### Added
- **Manage Menu Items (`index.tsx` & `add-dish.tsx`):**
  - Added an **Edit** button on each menu card to pass existing dish parameters (`id`, `name`, `description`, `course`, `price`) to `add-dish.tsx` for editing.
  - Added a **Delete** button on each menu card with an `Alert.alert` confirmation prompt and immediate list removal.
- **Search and Filter (`index.tsx`):**
  - Added a real-time, case-insensitive search bar to filter dishes by name.
  - Added course filter chips (`All`, `Starter`, `Main Course`, `Dessert`) to filter dishes by category.
  - Added a conditional **Clear** button and **Reset Filters** empty-state action to restore the full menu list.
- **Display Menu Statistics (`statistics.tsx`):**
  - Added total menu item counter (`globalMenuItems.length`).
  - Added overall average price calculation using `.reduce()` with zero-division protection.
  - Added per-course breakdown cards showing item count and average price for **Starters**, **Main Courses**, and **Desserts**.
- **User Experience & Validation (`add-dish.tsx`):**
  - Added clickable course selector pills (`Starter`, `Main Course`, `Dessert`) to eliminate invalid or misspelled course inputs.
  - Added `Alert.alert` success feedback when adding or updating a menu item.

### Changed & Refactored
- **State Sharing Across Screens:** Exported `globalMenuItems` from `index.tsx` so `statistics.tsx` dynamically reflects additions, edits, and deletions without stale data.
- **In-Place Item Updates:** Refactored the `useEffect` hook in `index.tsx` to check `findIndex` on incoming `params.id`, updating existing records in place instead of creating duplicate entries.
- **Numeric Price Validation:** Refactored `handleSaveDish` in `add-dish.tsx` to validate positive numeric input (`parseFloat(price) > 0`) and standardize currency formatting to two decimal places (`R0.00`).
- **Home Screen UI:** Updated the statistics navigation button label from `"Nothing yet"` to `"Menu Statistics"` and added a live filtered item counter (`Menu Items (X of Y)`).

---

## [2.0.0] - Part 2 Baseline
- Initial multi-screen navigation setup using Expo Router (`_layout.tsx`, `index.tsx`, `add-dish.tsx`, `statistics.tsx`).
- Basic form for adding new menu items with empty-field validation.
- Home screen `FlatList` displaying added menu items with name, description, course, and price.
