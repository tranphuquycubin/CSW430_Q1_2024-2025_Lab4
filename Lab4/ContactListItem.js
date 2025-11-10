import React from 'react';
import { TouchableOpacity, Text, View, Image, StyleSheet } from 'react-native';

export default function ContactListItem({ contact, onPress }) {
  return (
    <TouchableOpacity style={styles.item} onPress={onPress}>
      <Image source={{ uri: contact.picture.thumbnail }} style={styles.avatar} />
      <View>
        <Text style={styles.name}>
          {contact.name.first} {contact.name.last}
        </Text>
        <Text>{contact.phone}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    padding: 10,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: '#ccc'
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 10
  },
  name: {
    fontWeight: 'bold'
  }
});
