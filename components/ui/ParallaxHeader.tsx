import React from 'react';
import { StyleSheet } from 'react-native';
import Animated, { SharedValue } from 'react-native-reanimated';

import { IconSymbol } from '@/components/ui/IconSymbol';
import { useColorScheme } from '@/hooks/useColorScheme';
import { useParallaxHeaderAnimation } from '@/hooks/useParallaxHeaderAnimation';

const HEADER_HEIGHT = 170;

interface ParallaxHeaderProps {
  scrollOffset: SharedValue<number>;
}

export function ParallaxHeader({ scrollOffset }: ParallaxHeaderProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const headerAnimatedStyle = useParallaxHeaderAnimation(
    scrollOffset,
    HEADER_HEIGHT
  );

  return (
    <Animated.View
      style={[
        styles.container,
        { backgroundColor: colorScheme === 'dark' ? '#353636' : '#D0D0D0' },
        headerAnimatedStyle,
      ]}
    >
      <IconSymbol
        size={310}
        color="#808080"
        name="brain.head.profile.fill"
        style={styles.image}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: HEADER_HEIGHT,
    overflow: 'hidden',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  image: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
});
