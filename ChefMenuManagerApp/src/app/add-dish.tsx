import React, { useState, useEffect } from 'react';
import { globalMenuItems } from './index';
import { StyleSheet, Text, View, TextInput, Alert, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

const COURSES = ['Starter', 'Main Course', 'Dessert'];

export default function AddDishScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  // Check if user is in editing mode
  const isEditing = Boolean(params.id);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [course, setCourse] = useState('Starter');
  const [error, setError] = useState('');

  useEffect(() => {
    if (params.id) {
      setName((params.name as string) || '');
      setDescription((params.description as string) || '');
      setPrice((params.price as string) || '');
      setCourse((params.course as string) || 'Starter');
    }
  }, [params.id]);

  const handleAddDish = () => {
    if (!name.trim() || !description.trim() || !course.trim() || !price.trim()) {
      setError('Please fill in all fields before adding the dish.');
      return;
    }

    const numericPrice = parseFloat(price);
    if (isNaN(numericPrice) || numericPrice <= 0) {
      setError('Please enter a price greater than 0.');
      return;
    }

    // Prevents adding a duplicate dish name when creating a new dish
    if (!isEditing) {
      const isDuplicate = globalMenuItems.some(
        (item) => item.name.trim().toLowerCase() === name.trim().toLowerCase()
      );
      if (isDuplicate) {
        setError(`"${name.trim()}" is already on the menu.`);
        return;
      }
    }

    setError('');

    const dishId = isEditing ? (params.id as string) : Date.now().toString();
    const successMessage = isEditing
      ? `"${name.trim()}" has been updated!`
      : `"${name.trim()}" has been added to the menu!`;

    const navigateHome = () => {
      router.push({
        pathname: '/',
        params: {
          id: dishId,
          name: name.trim(),
          description: description.trim(),
          course,
          price: numericPrice.toFixed(2),
          action: isEditing ? 'update' : 'add',
        },
      });
    };

    // Alert.alert blocks navigation so handle web vs mobile cleanly
    if (Platform.OS === 'web') {
      window.alert(successMessage);
      navigateHome();
    } else {
      Alert.alert('Success', successMessage, [{ text: 'OK', onPress: navigateHome }]);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{isEditing ? 'Edit Menu Item' : 'Add New Menu Item'}</Text>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <Text style={styles.label}>Dish Name</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g., Garlic Butter Steak..."
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="e.g., Tender ribeye steak grilled to perfection basted in garlic butter..."
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={4}
      />

      <Text style={styles.label}>Select Course</Text>
      <View style={styles.courseRow}>
        {COURSES.map((item) => (
          <TouchableOpacity
            key={item}
            style={[styles.courseChip, course === item && styles.courseChipActive]}
            onPress={() => setCourse(item)}
          >
            <Text style={[styles.courseChipText, course === item && styles.courseChipTextActive]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Price (R)</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g., 150..."
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
      />

      <View style={styles.row}>
        <TouchableOpacity style={[styles.actionButton, styles.cancelButton]} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, styles.submitButton]} onPress={handleAddDish}>
          <Text style={styles.buttonText}>{isEditing ? 'Update Dish' : 'Save Dish'}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.homeButton} onPress={() => router.push('/')}>
        <Text style={styles.homeButtonText}>Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#98949498',
    paddingTop: 45,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    marginTop: 5,
    width: '100%',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#222',
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 6,
    marginLeft: 8,
  },
  input: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 20,
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
    paddingTop: 12,
  },
  courseRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  courseChip: {
    flex: 1,
    paddingVertical: 10,
    marginHorizontal: 3,
    borderRadius: 20,
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#ccc',
    alignItems: 'center',
  },
  courseChipActive: {
    backgroundColor: '#3d78b7',
    borderColor: '#3d78b7',
  },
  courseChipText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#333',
  },
  courseChipTextActive: {
    color: '#ffffff',
  },
  actionButton: {
    width: '48%',
    alignItems: 'center',
    padding: 14,
    borderRadius: 25,
  },
  cancelButton: {
    backgroundColor: '#a53232',
  },
  submitButton: {
    backgroundColor: '#469c3f',
  },
  buttonText: {
    fontSize: 15,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  errorText: {
    color: '#b00020',
    backgroundColor: '#fdecea',
    marginBottom: 15,
    borderRadius: 10,
    padding: 10,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  homeButtonText: {
    fontWeight: 'bold',
    color: '#ffffff',
    fontSize: 15,
  },
  homeButton: {
    marginTop: 5,
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
    borderWidth: 1,
    backgroundColor: '#346daa',
    alignItems: 'center',
    alignSelf: 'center',
    width: 160,
  },
});