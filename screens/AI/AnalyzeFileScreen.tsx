import React from 'react';
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { FilePicker } from '@/components/domain/FilePicker';
import { AnalysisResults } from '@/components/domain/AnalysisResults';
import { api } from '@/lib/api';
import * as DocumentPicker from 'expo-document-picker';

export default function AnalyzeFileScreen() {
  const [status, setStatus] = React.useState<'idle' | 'upload' | 'analyze' | 'success'>('idle');
  const [result, setResult] = React.useState<any | null>(null);

  const onPicked = async (file: DocumentPicker.DocumentPickerAsset) => {
    setStatus('upload');
    const form = new FormData();
    // @ts-expect-error RN FormData types
    form.append('file', { uri: file.uri, name: file.name, type: file.mimeType || 'application/octet-stream' });
    setStatus('analyze');
    const res = await api.analyzeFile(form);
    setResult(res);
    setStatus('success');
  };

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ padding: 16, gap: 12 }}>
      <FilePicker onPicked={onPicked} disabled={status === 'upload' || status === 'analyze'} />
      <View className="gap-2">
        <Text className="text-foreground font-semibold">État</Text>
        <Text className="text-[color:var(--tw-color-muted-foreground)]">
          {status === 'idle' && 'En attente de fichier'}
          {status === 'upload' && 'Upload en cours...'}
          {status === 'analyze' && 'Analyse en cours...'}
          {status === 'success' && 'Analyse terminée'}
        </Text>
        {(status === 'upload' || status === 'analyze') && <ActivityIndicator color="hsl(142 71% 45%)" />}
      </View>
      {result ? <AnalysisResults result={result} /> : null}
    </ScrollView>
  );
}


