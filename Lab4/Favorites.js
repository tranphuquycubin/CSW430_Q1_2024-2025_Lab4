import React from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import ContactThumb from './ContactThumb';

const dummyFavorites = [
  {
    login: { uuid: '1' },
    name: { first: 'John', last: 'Doe' },
    picture: { thumbnail: 'https://randomuser.me/api/portraits/thumb/men/1.jpg' }
  },
  {
    login: { uuid: '2' },
    name: { first: 'Jane', last: 'Smith' },
    picture: { thumbnail: 'https://randomuser.me/api/portraits/thumb/women/2.jpg' }
  }
];

export default function Favorites() {
  return (
    <FlatList
      data={dummyFavorites}
      keyExtractor={item => item.login.uuid}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <ContactThumb uri={item.picture.thumbnail} />
          <Text>{item.name.first} {item.name.last}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderColor: '#ccc'
  }
});
