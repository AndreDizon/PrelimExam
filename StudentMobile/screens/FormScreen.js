import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Text, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';


export default function FormScreen({ navigation }) {
  const [formData, setFormData] = useState({
    student_id: '',
    full_name: '',
    course: '',
    year_level: '',
  });


  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Student Registration</Text>


        <TextInput style={styles.input} placeholder="Student ID" onChangeText={val => setFormData({ ...formData, student_id: val })} />
        <TextInput style={styles.input} placeholder="Full Name" onChangeText={val => setFormData({ ...formData, full_name: val })} />
        <TextInput style={styles.input} placeholder="Course" onChangeText={val => setFormData({ ...formData, course: val })} />
        <TextInput style={styles.input} placeholder="Year Level" keyboardType="numeric" onChangeText={val => setFormData({ ...formData, year_level: val })} />

        <View style={styles.button}>
          <Button color="#4f506fff" title="Submit" onPress={() => navigation.navigate('Confirmation', { formData })} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}


const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#daddf7ff',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    color: '#504f6fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  input: {
    width: '60%',
    backgroundColor: '#bbbce3ff',
    height: 40,
    borderColor: '#9594dfff',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    borderRadius: 5,
    color: '#514f6fff',
  },
  button: {
    marginTop: 10,
    width: '30%',
    backgroundColor: '#9499dfff',
    borderRadius: 5,
    overflow: 'hidden',
  },
});
