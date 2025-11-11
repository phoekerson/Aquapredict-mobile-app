import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';
import { AnalysisResults } from '@/components/domain/AnalysisResults';
import { api } from '@/lib/api';
import * as DocumentPicker from 'expo-document-picker';

type Message = { role: 'user' | 'assistant'; content: string };

export default function ChatScreen() {
  const [messages, setMessages] = React.useState<Message[]>([
    { role: 'assistant', content: 'Bonjour, comment puis-je aider votre analyse ?' },
  ]);
  const [input, setInput] = React.useState('');
  const [uploadResult, setUploadResult] = React.useState<any | null>(null);
  const [loading, setLoading] = React.useState(false);

  const onSend = async () => {
    if (!input.trim()) return;
    const next = [...messages, { role: 'user', content: input }];
    setMessages(next);
    setInput('');
    setLoading(true);
    try {
      const { reply } = await api.postAIChat({ message: next[next.length - 1].content, fileAnalysis: uploadResult });
      setMessages([...next, { role: 'assistant', content: reply }]);
    } finally {
      setLoading(false);
    }
  };

  const pickFile = async () => {
    const res = await DocumentPicker.getDocumentAsync({
      type: ['text/csv', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel'],
      multiple: false,
      copyToCacheDirectory: true,
    });
    if (res.canceled || !res.assets?.length) return;
    const asset = res.assets[0];
    const form = new FormData();
    // @ts-expect-error FormData types on RN
    form.append('file', { uri: asset.uri, name: asset.name, type: asset.mimeType || 'application/octet-stream' });
    setLoading(true);
    try {
      const result = await api.analyzeFile(form);
      setUploadResult(result);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ padding: 16, gap: 12 }}>
      <View className="gap-2">
        {messages.map((m, idx) => (
          <View
            key={idx}
            className={`p-3 rounded-lg ${m.role === 'user' ? 'bg-secondary self-end' : 'bg-white border border-[color:var(--tw-color-border)] self-start'}`}
            style={{ maxWidth: '85%' }}
          >
            <Text className="text-foreground">{m.content}</Text>
          </View>
        ))}
      </View>
      <View className="gap-2">
        <Textarea value={input} onChangeText={setInput} placeholder="Posez une question..." />
        <View className="flex-row gap-8">
          <Button title={loading ? 'Envoi...' : 'Envoyer'} onPress={onSend} disabled={loading} />
          <Button title="Joindre fichier" variant="outline" onPress={pickFile} disabled={loading} />
        </View>
      </View>
      {uploadResult ? <AnalysisResults result={uploadResult} /> : null}
    </ScrollView>
  );
}


