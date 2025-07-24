import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Welcome to your first proper React Native app!</Text>
      <Text>Enter your first name:</Text>
      <TextInput placeholder='First name :'></TextInput>
      <Text></Text>
      <TextInput placeholder='Surname'></TextInput>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  newText:{
    fontSize: 24,
    fontFamily: "serif",
    fontWeight: "bold",
    color: "#00CED1"
    
  }
});
