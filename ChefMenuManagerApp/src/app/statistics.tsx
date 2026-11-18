import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
// Import the shared menu array from index.tsx
import { globalMenuItems } from './index';

export default function StatisticsScreen() {
  const router = useRouter();

  // Total number of dishes currently on the menu
  const totalItems = globalMenuItems.length;

  // Sum all dish prices from string to float
  const totalPrice = globalMenuItems.reduce((sum, item) => sum + (parseFloat(item.price) || 0), 0);
  // Calculate overall average price; default to '0.00' if the menu is empty to avoid dividing by zero
  const averagePrice = totalItems > 0 ? (totalPrice / totalItems).toFixed(2) : '0.00';

  // Fucntion that helps calculate average price and items in a course
  const getCourseStats = (courseName: string) => {
    const courseItems = globalMenuItems.filter((item) => item.course === courseName);
    const count = courseItems.length;
    const courseTotal = courseItems.reduce((sum, item) => sum + (parseFloat(item.price) || 0), 0);
    const avg = count > 0 ? (courseTotal / count).toFixed(2) : '0.00';
    return { count, avg };
  };