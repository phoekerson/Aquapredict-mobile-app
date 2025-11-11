import React from 'react';
import { View, Text } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

type Props = {
	onPicked: (file: DocumentPicker.DocumentPickerAsset) => void;
	disabled?: boolean;
};

export function FilePicker({ onPicked, disabled }: Props) {
	const pick = async () => {
		const res = await DocumentPicker.getDocumentAsync({
			type: ['text/csv', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel'],
			multiple: false,
			copyToCacheDirectory: true,
		});
		if (res.canceled || !res.assets?.length) return;
		onPicked(res.assets[0]);
	};
	return (
		<Card title="Analyse de fichier">
			<View className="gap-2">
				<Text className="text-[color:var(--tw-color-muted-foreground)]">
					Sélectionnez un fichier Excel/CSV (≤ 10 Mo).
				</Text>
				<Button title="Choisir un fichier" onPress={pick} disabled={disabled} />
			</View>
		</Card>
	);
}


