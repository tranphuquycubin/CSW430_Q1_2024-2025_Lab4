import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';

import Contact from './Contact';
import Favorites from './Favorites';
import ProfileContact from './ProfileContact';

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

// Stack Navigator để chứa Contact + ProfileContact
function ContactStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ContactList" component={Contact} options={{ title: 'Contacts' }} />
      <Stack.Screen name="ProfileContact" component={ProfileContact} options={{ title: 'Profile' }} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator initialRouteName="Contacts">
        <Drawer.Screen name="Contacts" component={ContactStack} />
        <Drawer.Screen name="Favorites" component={Favorites} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
