import { StyleSheet, View } from 'react-native';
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
import UserListItem from '@/components/ui/UserListItem';
import LoadingState from '@/components/ui/LoadingState';
import ErrorState from '@/components/ui/ErrorState';
import EmptyState from '@/components/ui/EmptyState';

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
    ({ item }: { item: User }) => <UserListItem user={item} />,
    []
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <LoadingState />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <ErrorState message={error.message} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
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
        ListEmptyComponent={<EmptyState message="No users found" />}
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
});
