# LeoVegasUK Native Candidate Task

This is a butchered version of an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

Fire up the app for details of the test task 🦁

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
    npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo


## Add the explaination of your changes here 🦁

### What I changed

#### UI improvements on Task screen

- Unified spacing and padding across components
- Rounded corners and subtle shadows for list items
- Search input positioned correctly below the header
- Parallax header aligned visually with the one on the home screen, with rounded bottom

#### Code structure

- Extracted user row into a `UserListItem` component
- Created separate components for `LoadingState`, `ErrorState`, and `EmptyState`
- Simplified rendering logic using early return (loading → error → list) in `task.tsx`

#### List behavior and performance

- Used a single `FlatList` (no `ScrollView` wrapper) for better performance
- Tuned `FlatList` props: `windowSize`, `initialNumToRender`, `removeClippedSubviews`, etc.
- Applied proper `contentContainerStyle` and `keyboardShouldPersistTaps="handled"`

### Bug fixes

- Fixed a critical rendering bug related to list virtualization
  - The original component used a `FlatList` nested inside a plain `ScrollView`
  - This caused a runtime error: "VirtualizedLists should never be nested inside plain ScrollViews with the same orientation"
  - The fix was to **remove the outer `ScrollView`** and use `FlatList` alone
  - This restores correct behavior, ensures performance, and removes the warning

------------------------------------------------------------------------------------------