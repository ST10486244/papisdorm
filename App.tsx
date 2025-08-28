import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native'; 
import { Button, StyleSheet, Text, TextInput, View, Image, Alert } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator(); 

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="Main Screen" 
          component={MainScreen} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="View Details" 
          component={ViewDetails as React.ComponentType<any>} 
          options={{ headerShown: true, title: "Car Details" }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  "Main Screen": undefined;
  "View Details": { car: string; specs: string };
};

function MainScreen({ navigation }: { navigation: any }) {
  const [Car, setCar] = useState('');
  const [Specs, setSpecs] = useState('');
  const [showFullName, setShowFullName] = useState(false);

  return (
    <View style={styles.container}>
      <Image source={require('./assets/bmw.jpeg')} style={styles.image} />

      <Text style={styles.newText}>Welcome to Sapphire Logistics!</Text>

      <Text style={styles.newText}>What car are you looking for:</Text>
      <TextInput
        style={styles.input}
        placeholder='Car :'
        placeholderTextColor="#C0C0C0"
        onChangeText={newText => setCar(newText)}
      />

      <Text style={styles.newText}>Enter car specs</Text>
      <TextInput
        style={styles.input}
        placeholder='Specs'
        placeholderTextColor="#C0C0C0"
        onChangeText={newText => setSpecs(newText)}
      />

      <Button
        title="Request"
        onPress={() => { 
          Alert.alert("Name: " + Car + " Specs: " + Specs);
          console.log("Car: " + Car + " Specs: " + Specs);
          setShowFullName(true);
        }}
        color="#FFD700"
      />

      <Button
        title="View Details"
        onPress={() => navigation.navigate("View Details", { car: Car, specs: Specs })}
        color="#1E90FF"
      />

      {showFullName && (
        <Text style={styles.resultText}>Available: {Car} {Specs}</Text>
      )}
    </View>
  );
}

function ViewDetails({ route }: NativeStackScreenProps<RootStackParamList, "View Details">) {
  const { car, specs } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.newText}>Car Details</Text>
      <Text style={styles.resultText}>Car: {car}</Text>
      <Text style={styles.resultText}>Specs: {specs}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
  },
  newText: {
    fontSize: 26,
    fontWeight: '700',
    color: "#C0C0C0",
    textTransform: 'uppercase',
    letterSpacing: 2,
    textAlign: 'center',
    marginTop: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.6)', 
textShadowOffset: { width: 1, height: 1 },
textShadowRadius: 2,
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: 20,
  },
  input: {
    height: 40,
    width: 250,
    borderColor: 'white',
    borderWidth: 1,
    color: 'white',
    marginBottom: 15,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  resultText: {
    color: "#C0C0C0",
    fontSize: 20,
    marginTop: 20,
  },
});