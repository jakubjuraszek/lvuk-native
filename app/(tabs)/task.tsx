import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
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
import SearchInput from '@/components/ui/SearchInput';

const AnimatedFlatList = Animated.FlatList<User>;

export default function UsersScreen() {
  const { users, loading, error } = useUsers();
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
      <View style={styles.userItem}>
        <Text style={styles.userName}>{item.name}</Text>
        <Text style={styles.userEmail}>{item.email}</Text>
      </View>
    ),
    []
  );

  return (
    <View style={styles.container}>
      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#808080" />
        </View>
      ) : error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>
            {error.message || 'Something went wrong. Please try again later.'}
          </Text>
        </View>
      ) : (
        <AnimatedFlatList
          data={filteredUsers}
          keyExtractor={keyExtractor}
          renderItem={renderUser}
          ListHeaderComponent={
            <View>
              <View style={styles.headerWrapper}>
                <ParallaxHeader scrollOffset={scrollY} />
              </View>
              <View style={styles.searchContainer}>
                <SearchInput
                  value={query}
                  onChangeText={setQuery}
                  returnKeyType="search"
                />
              </View>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.centerContainer}>
              <Text style={styles.emptyText}>No users found</Text>
            </View>
          }
          onScroll={scrollHandler}
          scrollEventThrottle={16}
          contentContainerStyle={{
            paddingBottom: bottom + 24,
            paddingTop: 0,
            paddingHorizontal: 16,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={true}
          removeClippedSubviews={true}
          maxToRenderPerBatch={10}
          windowSize={10}
          initialNumToRender={10}
          updateCellsBatchingPeriod={50}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchContainer: {
    marginTop: -16,
    marginBottom: 8,
  },
  headerWrapper: {
    marginHorizontal: -16,
  },
  userItem: {
    backgroundColor: '#fff',
    padding: 16,
    marginVertical: 6,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  userName: {
    fontSize: 17,
    fontWeight: '600',
    color: '#222',
    marginBottom: 2,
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
