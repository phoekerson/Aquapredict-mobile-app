import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { styled } from 'nativewind';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { api } from '@/lib/api';
import { useFocusEffect } from 'expo-router';
import { tokens } from '@/theme/tokens';

const Root = styled(ScrollView);
const Title = styled(Text);
const Subtitle = styled(Text);

export default function HomeScreen() {
  const [stats, setStats] = React.useState<{ totalSensors: number; activeSensors: number; totalReadings: number } | null>(null);
  useFocusEffect(
    React.useCallback(() => {
      let mounted = true;
      api.getStats().then((s) => mounted && setStats(s));
      return () => {
        mounted = false;
      };
    }, [])
  );

  return (
    <Root className="flex-1 bg-background" contentContainerStyle={{ padding: 16, gap: 16 }}>
      <View className="relative overflow-visible">
        <Animated.View
          entering={FadeInDown.duration(600)}
          className="rounded-2xl p-6 bg-white shadow-soft border border-[color:var(--tw-color-border)]"
        >
          <Title className="text-3xl font-bold text-foreground mb-2">
            Détectez tôt. Agissez vite.
          </Title>
          <Subtitle className="text-[color:var(--tw-color-muted-foreground)] mb-4">
            Surveillance des eaux usées par capteurs IoT et IA Gemini pour alerte précoce.
          </Subtitle>
          <Button title="Analyser avec l’IA" onPress={() => {}} />
        </Animated.View>
        <View
          style={{
            position: 'absolute',
            top: -20,
            left: -20,
            right: -20,
            bottom: -20,
            borderRadius: 24,
            shadowColor: tokens.colors.ring,
            shadowOpacity: 0.25,
            shadowRadius: 24,
          }}
        />
      </View>

      <View className="flex-row gap-3">
        <Card title="Capteurs IoT" subtitle="Mesures en continu" />
        <Card title="IA Gemini" subtitle="Analyses avancées" />
        <Card title="Alertes précoces" subtitle="Décisions rapides" />
      </View>

      <Card title="Statistiques">
        <View className="flex-row justify-between">
          <Text className="text-foreground font-semibold">Capteurs</Text>
          <Text className="text-foreground">{stats?.activeSensors ?? '—'} / {stats?.totalSensors ?? '—'}</Text>
        </View>
        <View className="flex-row justify-between mt-2">
          <Text className="text-foreground font-semibold">Lectures totales</Text>
          <Text className="text-foreground">{stats?.totalReadings ?? '—'}</Text>
        </View>
      </Card>
    </Root>
  );
}
