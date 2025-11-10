import React from 'react';
import { Image, StyleSheet } from 'react-native';

export default function ContactThumb({ uri }) {
  return <Image source={{ uri }} style={styles.thumb} />;
}

const styles = StyleSheet.create({
  thumb: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10
  }
});
