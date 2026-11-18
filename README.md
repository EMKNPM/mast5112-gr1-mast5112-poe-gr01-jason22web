# Chef's Menu Manager — MAST5112 POE (Part 3)

**Student:** Jason Dave Lewis  
**Module:** Mobile Application and Web Development (MAST5112)  
**Institution:** Emeris (Pietermaritzburg)  

## Overview
**Chef's Menu Manager** is a cross-platform mobile application built with **React Native**, **TypeScript**, and **Expo Router**. Designed for private chefs and restaurant managers, the app enables users to create, edit, delete, search, filter, and analyze menu items across three core courses: **Starter**, **Main Course**, and **Dessert**.

---

## Features Implemented (Part 3)
* **Add & Edit Menu Items (`add-dish.tsx`):**
  * Dual-mode form supporting both new dish creation and in-place editing of existing items.
  * Interactive course selector chips (`Starter`, `Main Course`, `Dessert`) to prevent spelling inconsistencies.
  * Input validation checking for empty fields and positive numeric pricing, paired with `Alert` confirmation feedback.
* **Manage Menu Items (`index.tsx`):**
  * Immediate UI updates when items are added, modified, or removed.
  * Confirmation dialog before deleting any menu item to prevent accidental data loss.
* **Search & Filter (`index.tsx`):**
  * Real-time case-insensitive search bar filtering dishes by name.
  * Quick course filter pills (`All`, `Starter`, `Main Course`, `Dessert`) that work alongside search queries.
  * One-tap **Clear** / **Reset Filters** controls to restore the full menu view.
* **Menu Statistics (`statistics.tsx`):**
  * Displays total menu item count and overall average price across the entire menu.
  * Breaks down item counts and individual average prices per course (`Starter`, `Main Course`, `Dessert`).

---

## Project Structure
```text
ChefMenuManagerApp/
└── src/
    └── app/
        ├── _layout.tsx       # Expo Router stack navigation configuration
        ├── index.tsx         # Home screen: menu list, search, course filters, edit/delete actions
        ├── add-dish.tsx      # Dual-mode form screen for adding and editing dishes
        └── statistics.tsx    # Live menu summary and per-course average price breakdown
```
## Reference List
Expo, 2026. Expo Router: File-based routing for React Native and web. [online] Available at: https://docs.expo.dev/router/introduction/ [Accessed 18 November 2026].
Expo, 2026. Expo SDK Documentation. [online] Available at: https://docs.expo.dev/ [Accessed 17 November 2026].
Meta Platforms, Inc., 2026. React Native Documentation: Core Components and APIs (FlatList, TextInput, Alert, StyleSheet, Platform). [online] Available at: https://reactnative.dev/docs/components-and-apis [Accessed 17 November 2026].
Microsoft, 2026. TypeScript Documentation: TypeScript for JavaScript Programmers. [online] Available at: https://www.typescriptlang.org/docs/ [Accessed 17 November 2026].
The Independent Institute of Education (IIE), 2026. MAST5112 Mobile Application and Web Development Portfolio of Evidence (POE). Pietermartzburg: The Independent Institute of Education. [Accessed 16 November 2026].
Programming with Mosh, 2024. React Native Tutorial for Beginners - Build a React Native App. [video online] Available at: https://www.youtube.com/watch?v=0-S5a0eXPoc [Accessed 16 November 2026].
IBM Skills Network, 2026. React Native: Developing Android and iOS Apps. [online] Coursera. Available at: https://www.coursera.org/learn/react-native-developing-android-and-ios-apps [Accessed 10 November 2026].
IBM Skills Network, 2026. Developing Mobile Apps with React Native Specialization. [online] Coursera. Available at: https://www.coursera.org/specializations/developing-mobile-apps-with-react-native [Accessed 10 November 2026].
IBM Skills Network, 2026. React Native: Developing Android and iOS Apps. [online] Coursera. Available at: https://www.coursera.org/learn/react-native-developing-android-and-ios-apps [Accessed 18 November 2026].
