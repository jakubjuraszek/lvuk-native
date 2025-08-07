import { StyleSheet, FlatList, Text, TextInput, View } from 'react-native';
import React, { useState } from 'react';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { useUsers } from '@/hooks/useUsers';
import { useFilteredUsers } from '@/hooks/useFilteredUsers';

export default function TabTwoScreen() {
  const { users } = useUsers();
  const [query, setQuery] = useState('');
  const filteredUsers = useFilteredUsers(users, query);

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="brain.head.profile.fill"
          style={styles.headerImage}
        />
      }
    >
      <View style={styles.container}>
        <TextInput
          style={styles.input}
          value={query}
          onChangeText={setQuery}
          placeholder="Search users..."
        />
      </View>
      <FlatList
        data={filteredUsers}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <Text style={styles.user}>{item.name}</Text>}
      />
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  container: {
    flexDirection: 'row',
    gap: 8,
  },
});
