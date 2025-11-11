import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { StatsCard } from '@/components/domain/StatsCard';
import { RiskIndicator } from '@/components/domain/RiskIndicator';
import { SensorChart } from '@/components/domain/SensorChart';
import { SensorsList } from '@/components/domain/SensorsList';
import { AlertsList } from '@/components/domain/AlertsList';
import { api } from '@/lib/api';

export default function DashboardScreen() {
  const [stats, setStats] = React.useState<any>(null);
  const [sensors, setSensors] = React.useState<any[]>([]);
  const [alerts, setAlerts] = React.useState<any[]>([]);
  const [series, setSeries] = React.useState<any[]>([]);

  React.useEffect(() => {
    let m = true;
    (async () => {
      const s = await api.getStats();
      const sens = await api.listSensors();
      const al = await api.listAlerts();
      const first = sens[0];
      const ser = first ? await api.getSensorReadings(first.id, 24, 50) : [];
      if (!m) return;
      setStats(s);
      setSensors(sens);
      setAlerts(al);
      setSeries(ser);
    })();
    const id = setInterval(() => {
      api.getStats().then((s) => setStats(s));
    }, 30000);
    return () => {
      m = false;
      clearInterval(id);
    };
  }, []);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ padding: 16, gap: 16 }}>
      <View className="flex-row gap-3">
        <View className="flex-1"><StatsCard label="Capteurs" value={`${stats?.activeSensors ?? '—'} / ${stats?.totalSensors ?? '—'}`} /></View>
        <View className="flex-1"><StatsCard label="Lectures" value={stats?.totalReadings ?? '—'} /></View>
      </View>
      <View className="flex-row gap-3">
        <View className="flex-1"><StatsCard label="Alertes actives" value={stats?.activeAlerts ?? '—'} /></View>
        <View className="flex-1">
          <RiskIndicator level={stats?.currentRiskLevel ?? 'low'} confidence={0.7} />
        </View>
      </View>
      <SensorChart data={series} />
      <SensorsList sensors={sensors} />
      <AlertsList alerts={alerts} />
    </ScrollView>
  );
}


