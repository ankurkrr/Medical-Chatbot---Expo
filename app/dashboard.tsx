import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';

// Define the type for a message
type Message = {
  role: 'patient' | 'bot';
  content: string;
};

export default function Dashboard() {
  const [messages, setMessages] = useState<Message[]>([]); // Explicitly define the type
  const [input, setInput] = useState('');
  const router = useRouter();

  const handleSend = async () => {
    if (!input.trim()) {
      Alert.alert('Error', 'Please enter a message.');
      return;
    }

    const newMessage: Message = { role: 'patient', content: input }; // Use the defined type
    setMessages((prev) => [...prev, newMessage]);

    const body = {
      prompt_type: 'acute_symptom',
      user_input: input,
    };
  

    try {
      console.log('Sending request to backend...');
      console.log('Request body:', JSON.stringify(body));
      // Replace this URL with the updated ngrok URL or your backend's IP address
      const response = await fetch('https://429d-103-134-102-87.ngrok-free.app/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const botMessage: Message = { role: 'bot', content: data.response }; // Use the defined type
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Error:', error);
      Alert.alert('Error', 'Failed to communicate with the chatbot. Please try again later.');
    }

    setInput('');
  };


  console.log(JSON.stringify({ message: input }));

  return (
    <View style={styles.container}>
      <ScrollView style={styles.chatContainer}>
        {messages.map((msg, index) => (
          <View
            key={index}
            style={[
              styles.message,
              msg.role === 'patient' ? styles.patientMessage : styles.botMessage,
            ]}
          >
            <Text style={styles.messageText}>{msg.content}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type your message..."
          placeholderTextColor="#aaa"
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 10,
  },
  chatContainer: {
    flex: 1,
    marginBottom: 10,
  },
  message: {
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    maxWidth: '80%',
  },
  patientMessage: {
    backgroundColor: '#6a1b9a',
    alignSelf: 'flex-end',
  },
  botMessage: {
    backgroundColor: '#333',
    alignSelf: 'flex-start',
  },
  messageText: {
    color: '#fff',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: '#1e1e1e',
    color: '#fff',
    padding: 10,
    borderRadius: 8,
    marginRight: 10,
  },
  sendButton: {
    backgroundColor: '#6a1b9a',
    padding: 10,
    borderRadius: 8,
  },
  sendButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
