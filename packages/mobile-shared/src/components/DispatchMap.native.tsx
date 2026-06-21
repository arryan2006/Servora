import React from 'react';
import { Text, View } from 'react-native';

import { useTheme } from '../theme/ThemeProvider';
import type { DispatchMapProps } from './DispatchMap';

/**
 * Native map placeholder. We previously used react-native-maps here, but that
 * requires a Google Maps API key on Android (com.google.android.geo.API_KEY)
 * and HARD-CRASHES at MapView init when the key is absent ("API key not found")
 * — which broke the booking → live-tracking flow on Android. iOS used Apple
 * Maps (no key) so it didn't crash, but to keep both platforms consistent and
 * key-free we render a stylised placeholder until the map is wired with a real
 * key in the live-tracking redesign.
 */
export function DispatchMap({ markers = [], height = 220 }: DispatchMapProps) {
  const t = useTheme();
  return (
    <View
      style={{
        height,
        borderRadius: t.radius.md,
        backgroundColor: t.colors.surfaceAlt,
        borderWidth: 1,
        borderColor: t.colors.line,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        gap: 6,
      }}
    >
      <Text style={{ fontSize: 30 }}>🗺️</Text>
      <Text style={{ color: t.colors.ink, fontWeight: '700', fontSize: 13 }}>Live location</Text>
      <Text style={{ color: t.colors.muted, fontSize: 12 }}>
        {markers.length} engineer{markers.length === 1 ? '' : 's'} on the map
      </Text>
    </View>
  );
}
