import { View, Text, TextInput, TouchableOpacity, StyleSheet, Platform, Alert } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import { useState, useMemo, useEffect } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
import { auth } from './firebaseConfig';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
WebBrowser.maybeCompleteAuthSession();
// @ts-ignore
import TypeWriter from 'react-native-typewriter';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const { role } = useLocalSearchParams(); // Extract the role from the query parameters

  useEffect(() => {
    console.log('Received role:', role); // Debugging: Check the role value
  }, [role]);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Missing Fields', 'Please enter both email and password');
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      Alert.alert('Login Successful', 'Welcome back!');

      // Route to the appropriate signup page based on the role
      if (role === 'doctor') {
        router.replace('/doctorsignup'); // Navigate to doctor signup
      } else if (role === 'patient') {
        router.replace('/dashboard'); // Navigate to patient signup
      } else {
        Alert.alert('Error', 'Invalid role. Please try again.');
      }
    } catch (error: any) {
      Alert.alert('Login Failed', error.message);
    }
  };

  const handlePasswordReset = async () => {
    if (!email) {
      Alert.alert('Enter Email', 'Please enter your email to reset password');
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      Alert.alert('Reset Email Sent', 'Please check your inbox');
    } catch (error: any) {
      Alert.alert('Reset Failed', error.message);
    }
  };

  const header = useMemo(() => {
    return (
      <TypeWriter typing={1} maxDelay={100}>
        <Text style={styles.heading}>Welcome {role === 'doctor' ? 'Doctor' : 'Patient'}</Text>
      </TypeWriter>
    );
  }, [role]);

  const [request, response, promptAsync] = Google.useAuthRequest({
    clientId: 'YOUR_WEB_CLIENT_ID',
    androidClientId: 'YOUR_ANDROID_CLIENT_ID',
    iosClientId: 'YOUR_IOS_CLIENT_ID',
  });

  useEffect(() => {
    if (response?.type === 'success') {
      Alert.alert('Google Login Successful 🎉');
      router.push('/dashboard');
    }
  }, [response]);

  return (
    <View style={styles.container}>
      {header}
      <Text style={styles.subheading}>Sign In</Text>

      <TextInput
        placeholder="Email"
        placeholderTextColor="#aaa"
        style={styles.input}
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor="#aaa"
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.signInButton} onPress={handleLogin}>
        <Text style={styles.signInButtonText}>Sign In</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={handlePasswordReset}>
        <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
      </TouchableOpacity>

      {/* Signup Button with Role-Based Routing */}
      <TouchableOpacity
        onPress={() => {
          if (role === 'doctor') {
            router.push('/doctorsignup'); // Navigate to doctor signup
          } else if (role === 'patient') {
            router.push('/patientsignup'); // Navigate to patient signup
          } else {
            Alert.alert('Error', 'Invalid role. Please try again.');
          }
        }}
      >
        <Text style={styles.signUpText}>New here? Sign Up</Text>
      </TouchableOpacity>

      <View style={styles.iconContainer}>
        <TouchableOpacity style={styles.iconBox} onPress={() => promptAsync()}>
          <AntDesign name="google" size={24} color="#fff" />
        </TouchableOpacity>

        {Platform.OS === 'ios' && (
          <TouchableOpacity style={styles.iconBox}>
            <AntDesign name="apple1" size={24} color="#fff" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  subheading: {
    fontSize: 22,
    color: '#ccc',
    marginBottom: 30,
  },
  input: {
    width: '100%',
    backgroundColor: '#1e1e1e',
    color: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  signInButton: {
    backgroundColor: '#6a1b9a',
    padding: 15,
    width: '100%',
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  signInButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  forgotPasswordText: {
    color: '#bbb',
    fontSize: 14,
    marginBottom: 50,
    textDecorationLine: 'underline',
  },
  signUpText: {
    color: '#bbb',
    fontSize: 14,
    marginBottom: 30,
  },
  iconContainer: {
    flexDirection: 'row',
    gap: 20,
  },
  iconBox: {
    backgroundColor: '#333',
    padding: 10,
    borderRadius: 10,
  },
});
