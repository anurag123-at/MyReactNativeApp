// app/screens/PostScreen.js
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Button, StyleSheet } from 'react-native';
import { useThemeColor } from '../../hooks/useThemeColor';

export default function PostScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const buttonColor = useThemeColor({}, 'primary');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => console.log(err));
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.item, { borderColor: textColor }]}
      onPress={() => navigation.navigate('Detail', { post: item })}
    >
      <Text style={{ color: textColor, fontWeight: 'bold' }}>{item.title}</Text>
      <Text style={{ color: textColor }}>{item.body}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={[styles.header, { color: textColor }]}>Posts List</Text>
      <FlatList
        data={posts}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
      />
      <Button
        title="Go to Counter App"
        color={buttonColor}
        onPress={() => navigation.navigate('Counter')}
      />
      <Text style={[styles.footer, { color: textColor }]}>End of List</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  header: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  item: { borderWidth: 1, padding: 10, borderRadius: 8, marginBottom: 10 },
  footer: { textAlign: 'center', marginVertical: 10, fontSize: 16 },
});
