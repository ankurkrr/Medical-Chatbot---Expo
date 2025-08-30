import React, { useState } from 'react';
import { ScrollView, View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from './firebaseConfig';


export default function PersonalInfoScreen() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    fullName: '',
    gender: '',
    age:'',
    bloodGroup: '',
    height: '',
    weight: '',
    phone: '',
    address: '',
    emergencyContact: '',
    allergies: '',
    medications: '',
    conditions: '',
    surgeries: '',
    vaccinations: '',
    symptoms: '',
    menstrualInfo: '',
    geneticDisorders: '',
    familyHistory: '',
    smoking: '',
    alcohol: '',
    diet: '',
  });

  const handleChange = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    console.log('Personal Info Submitted:', formData);
    // You can save this data to Firebase/DB here
    router.push('/dashboard'); // navigate after save
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.sectionHeader}>🧍 Basic Personal Info</Text>
      <TextInput style={styles.input} placeholder="Full Name" placeholderTextColor="#aaa" onChangeText={text => handleChange('fullName', text)} />
      <TextInput style={styles.input} placeholder="Age / Date of Birth" placeholderTextColor="#aaa" onChangeText={text => handleChange('dob', text)} />
      <TextInput style={styles.input} placeholder="Gender" placeholderTextColor="#aaa" onChangeText={text => handleChange('gender', text)} />
      <TextInput style={styles.input} placeholder="Blood Group" placeholderTextColor="#aaa" onChangeText={text => handleChange('bloodGroup', text)} />
      <TextInput style={styles.input} placeholder="Height (cm)" placeholderTextColor="#aaa" onChangeText={text => handleChange('height', text)} />
      <TextInput style={styles.input} placeholder="Weight (kg)" placeholderTextColor="#aaa" onChangeText={text => handleChange('weight', text)} />

      <Text style={styles.sectionHeader}>📞 Contact Information</Text>
      <TextInput style={styles.input} placeholder="Phone Number" placeholderTextColor="#aaa" onChangeText={text => handleChange('phone', text)} />
      <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#aaa" onChangeText={text => handleChange('email', text)} />
      <TextInput style={styles.input} placeholder="Address (City, State, Country, Zip)" placeholderTextColor="#aaa" onChangeText={text => handleChange('address', text)} />
      <TextInput style={styles.input} placeholder="Emergency Contact Number" placeholderTextColor="#aaa" onChangeText={text => handleChange('emergencyContact', text)} />

      <Text style={styles.sectionHeader}>🏥 Medical Information</Text>
      <TextInput style={styles.input} placeholder="Known Allergies" placeholderTextColor="#aaa" onChangeText={text => handleChange('allergies', text)} />
      <TextInput style={styles.input} placeholder="Current Medications" placeholderTextColor="#aaa" onChangeText={text => handleChange('medications', text)} />
      <TextInput style={styles.input} placeholder="Chronic Conditions" placeholderTextColor="#aaa" onChangeText={text => handleChange('conditions', text)} />
      <TextInput style={styles.input} placeholder="Past Surgeries" placeholderTextColor="#aaa" onChangeText={text => handleChange('surgeries', text)} />
      <TextInput style={styles.input} placeholder="Immunization Records" placeholderTextColor="#aaa" onChangeText={text => handleChange('vaccinations', text)} />
      <TextInput style={styles.input} placeholder="Current Symptoms" placeholderTextColor="#aaa" onChangeText={text => handleChange('symptoms', text)} />
      <TextInput style={styles.input} placeholder="Menstrual Info (optional)" placeholderTextColor="#aaa" onChangeText={text => handleChange('menstrualInfo', text)} />

      <Text style={styles.sectionHeader}>🧬 Family Medical History</Text>
      <TextInput style={styles.input} placeholder="Genetic Disorders" placeholderTextColor="#aaa" onChangeText={text => handleChange('geneticDisorders', text)} />
      <TextInput style={styles.input} placeholder="Family History (heart, cancer, etc)" placeholderTextColor="#aaa" onChangeText={text => handleChange('familyHistory', text)} />

      <Text style={styles.sectionHeader}>⚙️ Lifestyle & Habits</Text>
      <TextInput style={styles.input} placeholder="Smoking (Yes/No/Occasionally)" placeholderTextColor="#aaa" onChangeText={text => handleChange('smoking', text)} />
      <TextInput style={styles.input} placeholder="Alcohol Consumption" placeholderTextColor="#aaa" onChangeText={text => handleChange('alcohol', text)} />
      <TextInput style={styles.input} placeholder="Diet Type (Veg/Vegan/Non-Veg)" placeholderTextColor="#aaa" onChangeText={text => handleChange('diet', text)} />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Save & Continue</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    paddingHorizontal: 20,
    paddingTop: 40
  },
  sectionHeader: {
    fontSize: 18,
    color: '#00bcd4',
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#1e1e1e',
    color: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  button: {
    backgroundColor: '#00bcd4',
    padding: 16,
    borderRadius: 10,
    marginTop: 30,
    marginBottom: 40,
    alignItems: 'center',
  },
  buttonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
