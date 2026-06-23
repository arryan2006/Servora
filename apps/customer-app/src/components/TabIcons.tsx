import React from 'react';
import { View } from 'react-native';

// Bottom-tab icons drawn with plain Views only — no react-native-svg and no
// @expo/vector-icons (both fail to register their native view config in this
// app's Release build → white screen). Filled silhouettes tint with `color`.
export type TabName = 'Home' | 'Bookings' | 'Wallet' | 'Profile';

const CUTOUT = '#0d0d1a'; // tab-bar background, for "holes"

export function TabIcon({ name, color, size = 24 }: { name: TabName; color: string; size?: number }) {
  const s = size / 24; // scale factor (icons designed on a 24px grid)
  const px = (n: number) => n * s;

  if (name === 'Home') {
    return (
      <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        <View
          style={{
            width: 0,
            height: 0,
            borderLeftWidth: px(11),
            borderRightWidth: px(11),
            borderBottomWidth: px(10),
            borderLeftColor: 'transparent',
            borderRightColor: 'transparent',
            borderBottomColor: color,
          }}
        />
        <View style={{ width: px(16), height: px(9), backgroundColor: color, marginTop: -px(1), borderTopLeftRadius: px(2), borderTopRightRadius: px(2) }} />
      </View>
    );
  }

  if (name === 'Bookings') {
    return (
      <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: px(9), height: px(5), borderWidth: px(2), borderColor: color, borderBottomWidth: 0, borderTopLeftRadius: px(2), borderTopRightRadius: px(2), marginBottom: -px(1) }} />
        <View style={{ width: px(20), height: px(14), backgroundColor: color, borderRadius: px(3), alignItems: 'center', justifyContent: 'center' }}>
          <View style={{ width: px(20), height: px(2), backgroundColor: CUTOUT }} />
        </View>
      </View>
    );
  }

  if (name === 'Wallet') {
    return (
      <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: px(20), height: px(15), backgroundColor: color, borderRadius: px(3), justifyContent: 'center', alignItems: 'flex-end', paddingRight: px(3) }}>
          <View style={{ width: px(5), height: px(5), borderRadius: px(2.5), backgroundColor: CUTOUT }} />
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
