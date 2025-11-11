import React from 'react';
import { View, Text } from 'react-native';
import { styled } from 'nativewind';
import { Card } from '../ui/Card';

const Num = styled(Text);
const Label = styled(Text);

export function StatsCard({ label, value }: { label: string; value: string | number }) {
	return (
		<Card>
			<View className="gap-1">
				<Num className="text-2xl font-bold text-foreground">{String(value)}</Num>
				<Label className="text-[color:var(--tw-color-muted-foreground)]">
					{label}
				</Label>
			</View>
		</Card>
	);
}


