import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, TextInput, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

// Typescript defining the structure of the menu items
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  course: string;
  price: string;
}

// Exporting the global array so statistics screen can read the exact same list
export let globalMenuItems: MenuItem[] = [];

// Filter option displayed at top of menu
const FILTER_COURSES = ['All', 'starter', 'Main Cours', 'Dessert'];

export default function HomeScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  // Local state to store active menu items
  const [menuItems, setMenuItems] = useState<MenuItem[]>(globalMenuItems);
  // Search bar text state
  const [searchQuery, setSearchQuery] = useState('');
  // Course filter button 'All' shows every course
  const [selectedCourse, setSelectedCourse] = useState('All');

  // Adds newly added dishes from the add-dish screen when updated or added
  useEffect(() => {
    if (params.name && params.id) {
      const incomingId = params.id as string;
      const incomingDish: MenuItems = {
        id: incomingId,
        name: params.name as string,
        description: params.description as string,
        course: params.course as string,
        price: params.price as string,
      };

      // Checks if the dish alreaddy exists in the menu/array
      const existingIndex = globalMenuItems.findIndex((item) => item.id === incomingId);   

      if (existingIndex !== -1) {
        // if in menu overwrites existing dish price
        globalMenuItems[existingIndex] = incomingDish;
      } else {
        // if not found adds the dish to top of the list
        globalMenuItems = [incomingDish, ...globalMenuItems];
      }

      // Triggers a refesh so the flatlist
      setMenuItems([...flobalMenuItems]);
    }
  }, [params.id, params.name, params.description, params.course, params.price]);
  
  // Prompt for confirming before removing a dish
  const handleDeleteDish = (id: string, dishName: string) => {
    Alert.alert(
      'Delete Dish',
      'Are you sure you want to delete "${dishName}"?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'desctructive',
          onPress: () => {
            // Keeps all dishes except the deleted item/id
            globalMenuItems = globalMenuItems.fliter((item) => item.id !== id);
            setMenuItems([..globalMenuItems]);
          },
        },
      ]
    );
  };

  // Navigate to add dish screen so form pre-fills
  const handleEditDish = (item: MenuItem) => {
    router.pish({
      pathname: '/add-dish',
      params: {
        id: item.id,
        name: item.name,
        description: item.description,
        course: item.course,
        price: item.price,
      },
    });
  };

  // Resets search and filter courses back to default
  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCourse('All');
  };

  // Filters menuItems
  const filteredItems = menuItems.filter((item) => {
    // Checks if dish-name contains the search text 
    const matchesName = item.name.toLowerCse().includes(searchQuery.toLowerCase());
    // Checks if 'All' is selected 
    const matchesCourse = selctedCourse === 'All' || item.course === selectedCourse;
    return matchesName && matchesCourse;
  });

  const isFiltered = searchQuery.trim() !== '' || selectedCourse !== 'All';

  return (
    <View style={styles.container}>
      {/* Application Title */}
      <Text style={styles.title}>Chef's Menu Manager</Text>

      {/* Navigation buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.Button, styles.addDishButton]}
          onPress={() => router.push('/add-dish')}
          >
            Text style={styles.ButtonText}>Add New Dish</Text>
          </TouchableOpacity>
            
          <TouchableOpacity
            style={[styles.Button, styles.statisticsButton]}
            onPress={() => router.push('/statistics')}
          >
            <Text style={styles.buttonText}>Menu Statistics</Text>
          </TouchableOpacity>
        </View>

{/* Search Bar & Conditional Clear Button */}
      <View style={styles.searchRow}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search menu items by name..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {isFiltered && (
          <TouchableOpacity style={styles.clearButton} onPress={handleClearFilters}>
            <Text style={styles.clearButtonText}>Clear</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Course Filter Buttons */}
      <View style={styles.filterRow}>
        {FILTER_COURSES.map((course) => (
          <TouchableOpacity
            key={course}
            style={[styles.filterChip, selectedCourse === course && styles.filterChipActive]}
            onPress={() => setSelectedCourse(course)}
          >
            <Text style={[styles.filterText, selectedCourse === course && styles.filterTextActive]}>
              {course}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Displays how many items are currently shown out of the total */}
      <Text style={styles.subHeading}>
        Menu Items ({filteredItems.length} of {menuItems.length})
      </Text>

      {/* Conditional Rendering: Empty Menu vs. No Filter Matches vs. Dish List */}
      {menuItems.length === 0 ? (
        <Text style={styles.emptyText}>No menu items have been added yet...</Text>
      ) : filteredItems.length === 0 ? (
        <View style={styles.emptyFilterBox}>
          <Text style={styles.emptyText}>No dishes match your search or filter.</Text>
          <TouchableOpacity style={styles.resetButton} onPress={handleClearFilters}>
            <Text style={styles.resetButtonText}>Reset Filters</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filteredItems}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              {/* Dish Name & Price Row */}
              <View style={styles.cardHeader}>
                <Text style={styles.dishName}>{item.name}</Text>
                <Text style={styles.dishPrice}>R{item.price}</Text>
              </View>

              {/* Dish Description & Course Tag */}
              <Text style={styles.description}>{item.description}</Text>
              <Text style={styles.courseTags}>Course: {item.course}</Text>

              {/* Edit and Delete Buttons for each card */}
              <View style={styles.cardActions}>
                <TouchableOpacity
                  style={[styles.cardBtn, styles.editBtn]}
                  onPress={() => handleEditDish(item)}
                >
                  <Text style={styles.cardBtnText}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.cardBtn, styles.deleteBtn]}
                  onPress={() => handleDeleteDish(item.id, item.name)}
                >
                  <Text style={styles.cardBtnText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#98949498',
    paddingTop: 50,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#222',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  Button: {
    padding: 12,
    borderRadius: 10,
    width: '48%',
    alignItems: 'center',
  },
  addDishButton: {
    backgroundColor: '#529be9',
  },
  statisticsButton: {
    backgroundColor: '#1b3145',
  },
  ButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    fontSize: 15,
  },
  clearButton: {
    marginLeft: 8,
    backgroundColor: '#ba7d7d',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  clearButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  filterChip: {
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 15,
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  filterChipActive: {
    backgroundColor: '#385a77',
    borderColor: '#385a77',
  },
  filterText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
  },
  filterTextActive: {
    collor: '#fff',
  },
  subHeading: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 10,
    collor: '#222',    
  },
  emptyText: {
    fontStyle: 'italic',
    color: '#444',
    textAlign: 'center',
    marginTop: 20,
  },
  emptyFilterBox: {
    alighnItems: 'center',
    marginTop: 20,
  },
  resetButton: {
    marginTop: 10,
    backgroundColor: '#3d78b7',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  resetButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  card: {
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 12,
    backgroundColor: '#f9f9f9',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  dishName: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#222',
    flex: 1,
  },
  dishPrice: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#28a745'
  },
  description: {
    color: '#444',
    marginBottom: 6,
  },
  courseTags: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
    marginBottom: 10,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 8,
  },
  cardBtn: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 15,
  },
  editBtn: {
    backgroundColor: '#3d78b7',
  },
  deleteBtn: {
    backgroundColor: '#ba7d7d',
  },
  cardBtnText: {
    color: '#fff',
    fontWeigth: 'bold',
    fontSize: 13,
  },
});