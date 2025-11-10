import React, { useEffect, useState } from 'react';
import { FlatList, View, ActivityIndicator } from 'react-native';
import ContactListItem from './ContactListItem';

export default function Contact({ navigation }) {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://randomuser.me/api/?results=50')
      .then(res => res.json())
      .then(data => {
        setContacts(data.results);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  return (
    <FlatList
      data={contacts}
      keyExtractor={item => item.login.uuid}
      renderItem={({ item }) => (
        <ContactListItem
          contact={item}
          onPress={() => navigation.navigate('ProfileContact', { contact: item })}
        />
      )}
    />
  );
}
