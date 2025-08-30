import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { db } from './firebaseConfig';
import { collection, addDoc } from 'firebase/firestore';

export default function DoctorSignUp() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: '',
    gender: '',
    age: '',
    specialization: '',
    experience: '',
    email: '',
    password: '',
    reEnterPassword: '',
  });

  const handleChange = (key: string, value: string) => {
    setFormData({ ...formData, [key]: value });
  };

  const handleSubmit = async () => {
    if (!formData.email || !formData.password || !formData.reEnterPassword) {
      Alert.alert('Error', 'Please fill in all required fields.');
      return;
    }

    if (formData.password !== formData.reEnterPassword) {
      Alert.alert('Error', 'Passwords do not match.');
      return;
    }

    try {
      const { reEnterPassword, ...dataToSave } = formData; // Exclude reEnterPassword from Firestore
      await addDoc(collection(db, 'doctors'), dataToSave);
      Alert.alert('Success', 'Doctor info saved!');
      router.replace('/'); // Or navigate to a dashboard or next step
    } catch (error) {
      console.error('Error saving doctor data:', error);
      Alert.alert('Error', 'Failed to save doctor data.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Doctor Signup</Text>

      <TextInput
        style={styles.input}
        placeholder="Full Name"
        placeholderTextColor="#aaa"
        value={formData.name}
        onChangeText={(text) => handleChange('name', text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Gender"
        placeholderTextColor="#aaa"
        value={formData.gender}
        onChangeText={(text) => handleChange('gender', text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Age"
        placeholderTextColor="#aaa"
        value={formData.age}
        keyboardType="numeric"
        onChangeText={(text) => handleChange('age', text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Specialization"
        placeholderTextColor="#aaa"
        value={formData.specialization}
        onChangeText={(text) => handleChange('specialization', text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Years of Experience"
        placeholderTextColor="#aaa"
        value={formData.experience}
        keyboardType="numeric"
        onChangeText={(text) => handleChange('experience', text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#aaa"
        value={formData.email}
        keyboardType="email-address"
        onChangeText={(text) => handleChange('email', text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#aaa"
        value={formData.password}
        secureTextEntry
        onChangeText={(text) => handleChange('password', text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Re-enter Password"
        placeholderTextColor="#aaa"
        value={formData.reEnterPassword}
        secureTextEntry
        onChangeText={(text) => handleChange('reEnterPassword', text)}
      />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#121212',
    padding: 20,
    paddingBottom: 50,
  },
  header: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#444',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    color: '#fff',
  },
  button: {
    backgroundColor: '#00bcd4',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#000',
    fontWeight: 'bold',
  },
});
