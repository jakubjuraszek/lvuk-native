import { StyleSheet, FlatList, Text, TextInput, View } from 'react-native';
import React, { useCallback, useState } from 'react';
import { useUsers } from '@/hooks/useUsers';
import { useFilteredUsers } from '@/hooks/useFilteredUsers';
import { User } from '@/types/user';
import { useBottomTabOverflow } from '@/components/ui/TabBarBackground';
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';
import { ParallaxHeader } from '@/components/ui/ParallaxHeader';

const AnimatedFlatList = Animated.FlatList<User>;

export default function TabTwoScreen() {
  const { users } = useUsers();
  const [query, setQuery] = useState('');
  const filteredUsers = useFilteredUsers(users, query);
  const keyExtractor = useCallback((item: User) => item.id.toString(), []);
  const bottom = useBottomTabOverflow();
  const scrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const renderUser = useCallback(
    ({ item }: { item: User }) => (
      <View>
        <Text>{item.name}</Text>
      </View>
    ),
    []
  );

  return (
    <View style={styles.container}>
      <AnimatedFlatList
        data={filteredUsers}
        keyExtractor={keyExtractor}
        renderItem={renderUser}
        ListHeaderComponent={
          <>
            <ParallaxHeader scrollOffset={scrollY} />
            <TextInput
              style={styles.input}
              value={query}
              onChangeText={setQuery}
              placeholder="Search users..."
            />
          </>
        }
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingBottom: bottom }}
        showsVerticalScrollIndicator={true}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        windowSize={10}
        initialNumToRender={10}
        updateCellsBatchingPeriod={50}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  parallaxHeader: {
    height: 170,
    overflow: 'hidden',
  },
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  listContent: {
    flexGrow: 1,
  },
  searchContainer: {
    padding: 16,
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginTop: -8,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  userItem: {
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 4,
    borderRadius: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  userName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    minHeight: 200,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#d32f2f',
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  loader: {
    marginTop: 10,
  },
});
