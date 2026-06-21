import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useUI } from '../theme/ui';


const ADDRESSES = [
  { label: 'Office', isDefault: true, line: '4th Floor, Nexus Tower, MG Road', city: 'Bengaluru, Karnataka 560001', phone: '+91 98765 43210' },
  { label: 'Home', isDefault: false, line: 'B-204, Prestige Apartments, HSR Layout', city: 'Bengaluru, Karnataka 560102', phone: '+91 87654 32109' },
];

export function SavedAddressesScreen({ navigation }: AppScreenProps<'SavedAddresses'>) {
  const C = useUI();
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
        <View style={{ height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24 }}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10}><Text style={{ color: C.white, fontSize: 24 }}>←</Text></Pressable>
          <Text style={{ color: C.ink, fontSize: 20, fontWeight: '800' }}>Saved Addresses</Text>
          <Text style={{ color: C.white, fontSize: 24 }}>＋</Text>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24, gap: 12 }} showsVerticalScrollIndicator={false}>
          {ADDRESSES.map((a) => (
            <View key={a.label} style={{ backgroundColor: C.card, borderRadius: 20, padding: 16, gap: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>{a.label}</Text>
                {a.isDefault ? (
                  <View style={{ backgroundColor: C.green, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 28 }}>
                    <Text style={{ color: C.bg, fontSize: 11, fontWeight: '800' }}>Default</Text>
                  </View>
                ) : null}
              </View>
              <View style={{ gap: 10 }}>
                <Row icon="🏢" text={a.line} color={C.ink} />
                <Row icon="📍" text={a.city} color={C.muted} />
                <Row icon="📞" text={a.phone} color={C.muted} />
              </View>
              <View style={{ height: 1, backgroundColor: C.line }} />
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <Pill label="Edit" color={C.indigo} />
                <Pill label="Delete" color={C.red} />
                <Pill label="Set as Default" color={a.isDefault ? C.grey : C.muted} />
              </View>
            </View>
          ))}

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 16, backgroundColor: C.card }}>
            <Text style={{ fontSize: 16 }}>📍</Text>
            <Text style={{ flex: 1, color: C.muted, fontSize: 13 }}>Addresses are used to specify service locations. Add multiple addresses for different office locations.</Text>
          </View>
        </ScrollView>

        <View style={{ padding: 24 }}>
          <Pressable style={{ height: 56, borderRadius: 999, borderWidth: 1, borderColor: C.indigo, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 10 }}>
            <Text style={{ color: C.indigo, fontSize: 18 }}>＋</Text>
            <Text style={{ color: C.indigo, fontSize: 16, fontWeight: '800' }}>Add New Address</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}

function Row({ icon, text, color }: { icon: string; text: string; color: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <Text style={{ fontSize: 14 }}>{icon}</Text>
      <Text style={{ flex: 1, color, fontSize: 13 }}>{text}</Text>
    </View>
  );
}

function Pill({ label, color }: { label: string; color: string }) {
  return (
    <View style={{ height: 36, paddingHorizontal: 16, borderRadius: 999, borderWidth: 1, borderColor: color, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color, fontSize: 13, fontWeight: '800' }}>{label}</Text>
    </View>
  );
}
