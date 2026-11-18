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
// Compute stats for each of the three courses
  const starterStats = getCourseStats('Starter');
  const mainStats = getCourseStats('Main Course');
  const dessertStats = getCourseStats('Dessert');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Menu Statistics</Text>

      {/* Top Summary Card showing Total Items and Overall Average Price */}
      <View style={styles.summaryCard}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Total Menu Items</Text>
          <Text style={styles.statValue}>{totalItems}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Overall Average Price</Text>
          <Text style={styles.statValuePrice}>R{averagePrice}</Text>
        </View>
      </View>

      {/* Per-Course Breakdown Section */}
      <Text style={styles.subHeading}>Breakdown by Course</Text>

      {/* Starters Card */}
      <View style={styles.courseCard}>
        <View style={styles.courseRow}>
          <Text style={styles.courseTitle}>Starters</Text>
          <Text style={styles.courseCount}>{starterStats.count} item(s)</Text>
        </View>
        <Text style={styles.courseAvg}>Average Price: R{starterStats.avg}</Text>
      </View>

      {/* Main Courses Card */}
      <View style={styles.courseCard}>
        <View style={styles.courseRow}>
          <Text style={styles.courseTitle}>Main Courses</Text>
          <Text style={styles.courseCount}>{mainStats.count} item(s)</Text>
        </View>
        <Text style={styles.courseAvg}>Average Price: R{mainStats.avg}</Text>
      </View>

      {/* Desserts Card */}
      <View style={styles.courseCard}>
        <View style={styles.courseRow}>
          <Text style={styles.courseTitle}>Desserts</Text>
          <Text style={styles.courseCount}>{dessertStats.count} item(s)</Text>
        </View>
        <Text style={styles.courseAvg}>Average Price: R{dessertStats.avg}</Text>
      </View>

      {/* Back Navigation Button */}
      <TouchableOpacity style={styles.homeButton} onPress={() => router.back()}>
        <Text style={styles.homeButtonText}>Back to Menu</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

