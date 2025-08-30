import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Welcome</Text>
      <Text style={styles.subheading}>Login or Signup as Patient or Doctor</Text>

      {/* Google Login */}
      <TouchableOpacity style={styles.button}>
        <Image
          source={{ uri: 'https://img.icons8.com/color/48/google-logo.png' }}
          style={styles.icon}
        />
        <Text style={styles.buttonText}>Continue with Google</Text>
      </TouchableOpacity>

      {/* Apple Login */}
      <TouchableOpacity style={styles.button}>
        <Image
          source={{ uri: 'https://img.icons8.com/ios-filled/50/mac-os.png' }}
          style={styles.icon}
        />
        <Text style={styles.buttonText}>Continue with Apple</Text>
      </TouchableOpacity>

      {/* Email Login */}
      <TouchableOpacity style={styles.button}>
        <Image
          source={{ uri: 'https://img.icons8.com/ios-glyphs/30/new-post.png' }}
          style={styles.icon}
        />
        <Text style={styles.buttonText}>Continue with Email</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff'
  },
  heading: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10
  },
  subheading: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eee',
    padding: 12,
    marginVertical: 10,
    borderRadius: 10,
    width: '100%'
  },
  buttonText: {
    fontSize: 16,
    marginLeft: 10
  },
  icon: {
    width: 24,
    height: 24
  }
});
