import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Card } from '../ui/Card';

type Result = {
	summary: string;
	charts: Array<{ title: string; series: Array<{ x: string | number; y: number }> }>;
	tables: Array<{ title: string; headers: string[]; rows: string[][] }>;
	insights: string[];
};

export function AnalysisResults({ result }: { result: Result }) {
	return (
		<ScrollView className="gap-3">
			<Card title="Résumé">
				<Text className="text-foreground">{result.summary}</Text>
			</Card>
			{result.tables?.map((t, idx) => (
				<Card key={idx} title={t.title}>
					<View className="gap-2">
						<View className="flex-row justify-between">
							{t.headers.map((h, i) => (
								<Text key={i} className="font-semibold text-foreground">{h}</Text>
							))}
						</View>
						{t.rows.map((row, rIdx) => (
							<View key={rIdx} className="flex-row justify-between border-t border-[color:var(--tw-color-border)] pt-2">
								{row.map((cell, cIdx) => (
									<Text key={cIdx} className="text-[color:var(--tw-color-muted-foreground)]">{cell}</Text>
								))}
							</View>
						))}
					</View>
				</Card>
			))}
			{result.insights?.length ? (
				<Card title="Insights">
					<View className="gap-2">
						{result.insights.map((i, idx) => (
							<Text key={idx} className="text-foreground">• {i}</Text>
						))}
					</View>
				</Card>
			) : null}
		</ScrollView>
	);
}


