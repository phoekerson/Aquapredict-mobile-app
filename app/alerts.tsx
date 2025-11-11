import React from 'react';
import { ScrollView } from 'react-native';
import { AlertsList } from '@/components/domain/AlertsList';
import { api } from '@/lib/api';

export default function AlertsScreen() {
  const [alerts, setAlerts] = React.useState<any[]>([]);
  React.useEffect(() => {
    api.listAlerts().then(setAlerts);
  }, []);
  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ padding: 16 }}>
      <AlertsList alerts={alerts} />
    </ScrollView>
  );
}


