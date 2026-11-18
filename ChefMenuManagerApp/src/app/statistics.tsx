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

      {/* Top summary card */}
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

      {/* Per course breakdown section */}
      <Text style={styles.subHeading}>Breakdown by Course</Text>

      {/* Starters Card */}
      <View style={styles.courseCard}>
        <View style={styles.courseRow}>
          <Text style={styles.courseTitle}>Starters</Text>
          <Text style={styles.courseCount}>{starterStats.count} item(s)</Text>
        </View>
        <Text style={styles.courseAvg}>Average Price: R{starterStats.avg}</Text>
      </View>

      {/* Main courses card */}
      <View style={styles.courseCard}>
        <View style={styles.courseRow}>
          <Text style={styles.courseTitle}>Main Courses</Text>
          <Text style={styles.courseCount}>{mainStats.count} item(s)</Text>
        </View>
        <Text style={styles.courseAvg}>Average Price: R{mainStats.avg}</Text>
      </View>

      {/* Desserts card */}
      <View style={styles.courseCard}>
        <View style={styles.courseRow}>
          <Text style={styles.courseTitle}>Desserts</Text>
          <Text style={styles.courseCount}>{dessertStats.count} item(s)</Text>
        </View>
        <Text style={styles.courseAvg}>Average Price: R{dessertStats.avg}</Text>
      </View>

      {/* Back navigation button */}
      <TouchableOpacity style={styles.homeButton} onPress={() => router.back()}>
        <Text style={styles.homeButtonText}>Back to Menu</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#98949498',
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#222',
  },
  summaryCard: {
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: 1,
    height: '80%',
    backgroundColor: '#ddd',
  },
  statLabel: {
    fontSize: 13,
    color: '#555',
    marginBottom: 6,
    textAlign: 'center',
  },
  statValue: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#385a77',
  },
  statValuePrice: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#28a745',
  },
  subHeading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#222',
  },
  courseCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  courseRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },
  courseCount: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#3d78b7',
  },
  courseAvg: {
    fontSize: 14,
    color: '#555',
  },
  homeButton: {
    marginTop: 20,
    paddingVertical: 14,
    borderRadius: 25,
    backgroundColor: '#3d5f83',
    alignItems: 'center',
    alignSelf: 'center',
    width: 200,
  },
  homeButtonText: {
    fontWeight: 'bold',
    color: '#ffffff',
    fontSize: 15,
  },
});