import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen() {
  const [apiUrl, setApiUrl] = React.useState('');

  React.useEffect(() => {
    AsyncStorage.getItem('config:API_URL').then((v) => v && setApiUrl(v));
  }, []);

  const save = async () => {
    await AsyncStorage.setItem('config:API_URL', apiUrl);
    alert('Sauvegardé. Redémarrez l\'app pour appliquer.');
  };

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ padding: 16, gap: 12 }}>
      <Text className="text-foreground text-xl font-bold">Paramètres</Text>
      <View className="gap-2">
        <Text className="text-foreground font-semibold">API URL</Text>
        <Input placeholder="https://example.com" value={apiUrl} onChangeText={setApiUrl} />
        <Button title="Enregistrer" onPress={save} />
      </View>
    </ScrollView>
  );
}


