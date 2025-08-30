import { View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';

export default function LandingPage() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Text style={styles.heading}>Welcome To HealthConnect</Text>
      <Text style={styles.subheading}>Connecting Patient and Doctor Seamlessly</Text>

      {/* Navigate to login page for patients */}
      <TouchableOpacity
        style={styles.buttonPatient}
        onPress={() => router.push('/login?role=patient')}
      >
        <Text style={styles.buttonText}>I’m a Patient</Text>
      </TouchableOpacity>

      {/* Navigate to login page for doctors */}
      <TouchableOpacity
        style={styles.buttonDoctor}
        onPress={() => router.push('/login?role=doctor')}
      >
        <Text style={styles.buttonText}>I’m a Doctor</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  subheading: {
    fontSize: 17,
    color: '#bbb',
    marginBottom: 40,
  },
  buttonPatient: {
    backgroundColor: 'transparent',
    borderColor: '#add8e6',
    borderWidth: 2,
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginBottom: 20,
    width: '100%',
    alignItems: 'center',
  },
  buttonDoctor: {
    backgroundColor: 'transparent',
    borderColor: '#add8e6',
    borderWidth: 2,
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
});