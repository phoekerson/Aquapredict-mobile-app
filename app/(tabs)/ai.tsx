import React from 'react';
import { View, Text, Pressable } from 'react-native';
import ChatScreen from '@/screens/AI/ChatScreen';
import AnalyzeFileScreen from '@/screens/AI/AnalyzeFileScreen';
import { styled } from 'nativewind';

const Tab = styled(Pressable);
const Label = styled(Text);

export default function AIScreen() {
  const [tab, setTab] = React.useState<'chat' | 'file'>('chat');
  return (
    <View className="flex-1 bg-background">
      <View className="flex-row p-3 gap-3">
        <Tab
          onPress={() => setTab('chat')}
          className={`flex-1 h-10 rounded-lg items-center justify-center ${tab === 'chat' ? 'bg-primary' : 'bg-secondary'}`}
        >
          <Label className={`${tab === 'chat' ? 'text-white' : 'text-foreground'} font-semibold`}>Chat IA</Label>
        </Tab>
        <Tab
          onPress={() => setTab('file')}
          className={`flex-1 h-10 rounded-lg items-center justify-center ${tab === 'file' ? 'bg-primary' : 'bg-secondary'}`}
        >
          <Label className={`${tab === 'file' ? 'text-white' : 'text-foreground'} font-semibold`}>Analyse de fichier</Label>
        </Tab>
      </View>
      {tab === 'chat' ? <ChatScreen /> : <AnalyzeFileScreen />}
    </View>
  );
}


