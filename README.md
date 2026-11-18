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
