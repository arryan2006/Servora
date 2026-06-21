import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TIERS } from '../types';
import { useUI } from '../theme/ui';

const CURRENT_TIER = 'Gold';

const BONUSES = [
  { id: 'weekend', icon: '⚡', tint: '#eef2ff', label: 'Weekend Push', reward: '+₹300/job' },
  { id: 'peak', icon: '⏰', tint: '#fef3c7', label: 'Peak-Hour Top-up', reward: '+₹200/job' },
  { id: 'fivestar', icon: '⭐', tint: '#dcfce7', label: '5-Star Streak', reward: '+₹500 for 10★' },
  { id: 'referral', icon: '🧑', tint: '#e0f2fe', label: 'Refer an Engineer', reward: '+₹1,000' },
];

export function RewardsScreen() {
  const C = useUI();
  const goldComm = TIERS.find((t) => t.name === CURRENT_TIER)?.commission ?? 18;

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        {/* App bar */}
        <View style={{ height: 64, justifyContent: 'center', paddingHorizontal: 24 }}>
          <Text style={{ color: C.ink, fontSize: 24, fontWeight: '800' }}>Rewards</Text>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 8, paddingBottom: 32, gap: 24 }} showsVerticalScrollIndicator={false}>
          {/* Weekly quest */}
          <View style={{ backgroundColor: C.indigo, borderRadius: 20, padding: 18, gap: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ color: '#fff', fontSize: 16, fontWeight: '800' }}>⚡ Weekly Quest</Text>
              <View style={{ backgroundColor: '#fff', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 }}>
                <Text style={{ color: C.indigo, fontSize: 13, fontWeight: '800' }}>₹800</Text>
              </View>
            </View>
            <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14 }}>8 of 12 jobs</Text>
            <View style={{ height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.3)', overflow: 'hidden' }}>
              <View style={{ height: 8, width: '67%', backgroundColor: '#fff' }} />
            </View>
          </View>

          {/* Stats row */}
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <View style={{ flex: 1, backgroundColor: C.card, borderRadius: 20, padding: 16, gap: 4 }}>
              <Text style={{ color: C.amber, fontSize: 24, fontWeight: '900' }}>🔥 14 days</Text>
              <Text style={{ color: C.muted, fontSize: 12 }}>Login Streak</Text>
            </View>
            <View style={{ flex: 1, backgroundColor: C.card, borderRadius: 20, padding: 16, gap: 4 }}>
              <Text style={{ color: C.amber, fontSize: 22, fontWeight: '900' }}>👑 {CURRENT_TIER}</Text>
              <Text style={{ color: C.muted, fontSize: 12 }}>{goldComm}% commission</Text>
            </View>
          </View>

          {/* Tier progress */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 16, gap: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ color: C.ink, fontSize: 14, fontWeight: '800' }}>Gold → Platinum</Text>
              <Text style={{ color: C.amber, fontSize: 12, fontWeight: '800' }}>72%</Text>
            </View>
            <View style={{ height: 8, borderRadius: 4, backgroundColor: C.chip, overflow: 'hidden' }}>
              <View style={{ height: 8, width: '72%', backgroundColor: C.amber }} />
            </View>
            <View style={{ gap: 4 }}>
              <Text style={{ color: C.muted, fontSize: 12 }}>72/100 jobs to Platinum</Text>
              <Text style={{ color: C.muted, fontSize: 12, opacity: 0.8 }}>Higher tier = lower commission + priority dispatch</Text>
            </View>
          </View>

          {/* Active bonuses */}
          <View style={{ gap: 12 }}>
            <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>Active Bonuses</Text>
            <View style={{ gap: 8 }}>
              {BONUSES.map((b) => (
                <View key={b.id} style={{ backgroundColor: C.card, borderRadius: 20, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <View style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: C.dark ? 'rgba(99,102,241,0.15)' : b.tint, alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ fontSize: 16 }}>{b.icon}</Text>
                  </View>
                  <Text style={{ flex: 1, color: C.ink, fontSize: 14 }}>{b.label}</Text>
                  <Text style={{ color: C.amber, fontSize: 14, fontWeight: '800' }}>{b.reward}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Tier table */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 16 }}>
            {TIERS.map((tier) => {
              const isCurrent = tier.name === CURRENT_TIER;
              const isPlatinum = tier.name === 'Platinum';
              return (
                <View key={tier.name} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Text style={{ color: isCurrent ? C.amber : C.ink, fontSize: 14, fontWeight: '700' }}>{tier.name}</Text>
                    {isPlatinum ? <Text style={{ color: C.cyan, fontSize: 10, fontWeight: '800' }}>+ PRIORITY</Text> : null}
                  </View>
                  <Text style={{ color: isCurrent ? C.amber : C.muted, fontSize: 13, fontWeight: '700' }}>{tier.commission}% comm.</Text>
                </View>
              );
            })}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
