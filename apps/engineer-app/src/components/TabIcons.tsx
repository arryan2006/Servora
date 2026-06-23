import React from 'react';
import { View } from 'react-native';

// Bottom-tab icons drawn with plain Views only (no react-native-svg / vector-icons
// which fail to register in this Release setup). Tinted by `color`.
export type TabName = 'Home' | 'Earnings' | 'Rewards' | 'Profile';

const CUTOUT = '#0d0d1a';

export function TabIcon({ name, color, size = 24 }: { name: TabName; color: string; size?: number }) {
  const s = size / 24;
  const px = (n: number) => n * s;

  if (name === 'Home') {
    return (
      <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: 0, height: 0, borderLeftWidth: px(11), borderRightWidth: px(11), borderBottomWidth: px(10), borderLeftColor: 'transparent', borderRightColor: 'transparent', borderBottomColor: color }} />
        <View style={{ width: px(16), height: px(9), backgroundColor: color, marginTop: -px(1), borderTopLeftRadius: px(2), borderTopRightRadius: px(2) }} />
      </View>
    );
  }

  if (name === 'Earnings') {
    return (
      <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: px(20), height: px(15), backgroundColor: color, borderRadius: px(3), justifyContent: 'center', alignItems: 'flex-end', paddingRight: px(3) }}>
          <View style={{ width: px(5), height: px(5), borderRadius: px(2.5), backgroundColor: CUTOUT }} />
        </View>
      </View>
    );
  }

  if (name === 'Rewards') {
    // medal: ring + center dot + ribbon legs
    return (
      <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: px(15), height: px(15), borderRadius: px(7.5), borderWidth: px(2.5), borderColor: color, alignItems: 'center', justifyContent: 'center', marginBottom: px(1) }} />
        <View style={{ position: 'absolute', bottom: px(2), flexDirection: 'row', gap: px(3) }}>
          <View style={{ width: px(3), height: px(6), backgroundColor: color, transform: [{ rotate: '12deg' }] }} />
          <View style={{ width: px(3), height: px(6), backgroundColor: color, transform: [{ rotate: '-12deg' }] }} />
        </View>
      </View>
    );
  }

  // Profile
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: px(9), height: px(9), borderRadius: px(4.5), backgroundColor: color }} />
      <View style={{ width: px(16), height: px(9), backgroundColor: color, borderTopLeftRadius: px(8), borderTopRightRadius: px(8), marginTop: px(2) }} />
    </View>
  );
}
