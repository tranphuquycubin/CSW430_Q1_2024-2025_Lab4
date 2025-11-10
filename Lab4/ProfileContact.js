import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function ProfileContact({ route }) {
  const { contact } = route.params;

  return (
    <View style={styles.container}>
      <Image source={{ uri: contact.picture.large }} style={styles.image} />
      <Text style={styles.name}>
        {contact.name.title} {contact.name.first} {contact.name.last}
      </Text>
      <Text>Email: {contact.email}</Text>
      <Text>Phone: {contact.phone}</Text>
      <Text>Location: {contact.location.city}, {contact.location.country}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center'
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold'
  }
});
