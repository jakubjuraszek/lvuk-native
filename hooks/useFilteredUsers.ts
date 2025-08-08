import { User } from '@/types/user';
import { useMemo } from 'react';

export function useFilteredUsers(users: User[], query: string): User[] {
  const filtered = useMemo(() => {
    if (!query.trim()) return users;

    return users.filter((user) =>
      user.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [users, query]);

  return filtered;
}
