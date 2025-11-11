import React from 'react';
import { useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { api } from '@/lib/api';
import { SensorChart } from '@/components/domain/SensorChart';
import { Card } from '@/components/ui/Card';

export default function SensorDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [readings, setReadings] = React.useState<any[]>([]);
  const [meta, setMeta] = React.useState<any | null>(null);
  React.useEffect(() => {
    if (!id) return;
    api.listSensors().then((all) => setMeta(all.find((s) => s.id === id) || null));
    api.getSensorReadings(String(id), 24, 50).then(setReadings);
  }, [id]);
  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ padding: 16, gap: 12 }}>
      <Text className="text-foreground text-xl font-bold">{meta?.name ?? `Capteur ${id}`}</Text>
      <Card title="Métadonnées">
        <View className="gap-2">
          <Text className="text-foreground">ID: {id}</Text>
          <Text className="text-foreground">Statut: {meta?.status}</Text>
          <Text className="text-foreground">Localisation: {meta?.location ?? 'n/a'}</Text>
        </View>
      </Card>
      <SensorChart data={readings} />
    </ScrollView>
  );
}


