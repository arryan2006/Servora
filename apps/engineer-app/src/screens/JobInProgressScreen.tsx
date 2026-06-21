import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AppScreenProps } from '../navigation/types';
import { useJobStore } from '../store/job.store';
import { useUI } from '../theme/ui';

export function JobInProgressScreen({ navigation }: AppScreenProps<'JobInProgress'>) {
  const C = useUI();
  const job = useJobStore((s) => s.job);
  const addProof = useJobStore((s) => s.addProof);
  const completeWork = useJobStore((s) => s.completeWork);
  const [done, setDone] = useState<Record<number, boolean>>({});

  const tasks = job?.tasks ?? [];
  const doneCount = tasks.filter((_, i) => done[i]).length;
  const proofCount = job?.proof.length ?? 0;
  const canComplete = proofCount >= 2;

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        {/* App bar */}
        <View style={{ height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 }}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={{ width: 40 }}>
            <Text style={{ color: C.ink, fontSize: 24 }}>←</Text>
          </Pressable>
          <Text style={{ color: C.ink, fontSize: 18, fontWeight: '800' }}>Job In Progress</Text>
          <View style={{ borderWidth: 1, borderColor: C.amber, borderRadius: 99, paddingHorizontal: 10, paddingVertical: 5 }}>
            <Text style={{ color: C.amber, fontSize: 11, fontWeight: '800' }}>In Progress</Text>
          </View>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, gap: 20, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
          {/* Job header */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 16, gap: 8 }}>
            <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>{job?.serviceName}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 }}>
              <Text style={{ flex: 1, color: C.muted, fontSize: 13 }}>{job?.customerName} · {job?.address}</Text>
              <Text style={{ color: C.green, fontSize: 14, fontWeight: '800' }}>Payout: ₹{job?.payout.toLocaleString('en-IN')}</Text>
            </View>
          </View>

          {/* Task checklist */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 16, gap: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>Task Checklist</Text>
              <Text style={{ color: C.muted, fontSize: 13 }}>{doneCount}/{tasks.length} done</Text>
            </View>
            <View style={{ gap: 12 }}>
              {tasks.map((task, i) => {
                const isDone = !!done[i];
                return (
                  <Pressable key={task} onPress={() => setDone((d) => ({ ...d, [i]: !d[i] }))} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <View style={{ width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center', backgroundColor: isDone ? C.green : 'transparent', borderWidth: isDone ? 0 : 1.5, borderColor: C.dark ? 'rgba(255,255,255,0.18)' : C.border }}>
                      {isDone ? <Text style={{ color: '#fff', fontSize: 12, fontWeight: '900' }}>✓</Text> : null}
                    </View>
                    <Text style={{ flex: 1, color: isDone ? C.muted : C.ink, fontSize: 14, fontWeight: isDone ? '400' : '600', textDecorationLine: isDone ? 'line-through' : 'none' }}>{task}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Proof of work */}
          <View style={{ backgroundColor: C.card, borderRadius: 20, padding: 16, gap: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ color: C.ink, fontSize: 16, fontWeight: '800' }}>Proof of Work</Text>
              <View style={{ backgroundColor: C.bg, borderRadius: 99, paddingHorizontal: 10, paddingVertical: 4 }}>
                <Text style={{ color: canComplete ? C.green : C.muted, fontSize: 12, fontWeight: '800' }}>{proofCount}/2 {canComplete ? '✓' : ''}</Text>
              </View>
            </View>
            <Text style={{ color: C.muted, fontSize: 13 }}>Minimum 2 photos required to complete job.</Text>
            <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
              {(job?.proof ?? []).map((p) => (
                <View key={p} style={{ width: 100, height: 80, borderRadius: 12, backgroundColor: C.chip, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 24 }}>🖼️</Text>
                </View>
              ))}
              <Pressable onPress={addProof} style={{ width: 100, height: 80, borderRadius: 12, borderWidth: 1, borderColor: C.dark ? '#4b5563' : C.border, borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
                <Text style={{ color: C.muted, fontSize: 18 }}>＋</Text>
                <Text style={{ color: C.muted, fontSize: 11 }}>Add</Text>
              </Pressable>
            </View>
            <Pressable onPress={addProof} style={{ height: 56, borderRadius: 24, backgroundColor: C.indigo, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <Text style={{ fontSize: 16 }}>📷</Text>
              <Text style={{ color: '#fff', fontSize: 14, fontWeight: '800' }}>Take Photo</Text>
            </Pressable>
          </View>

          {/* Complete */}
          <Pressable onPress={() => { completeWork(); navigation.replace('CloseJob'); }} disabled={!canComplete} style={{ height: 56, borderRadius: 16, backgroundColor: C.indigo, alignItems: 'center', justifyContent: 'center', opacity: canComplete ? 1 : 0.4 }}>
            <Text style={{ color: '#fff', fontSize: 17, fontWeight: '800' }}>Complete Job ✓</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
