import React from 'react';
import { View, Text } from 'react-native';
import { styled } from 'nativewind';
import { AlertItem } from '../../lib/api';
import { Badge } from '../ui/Badge';

const Row = styled(View);
const Title = styled(Text);
const Time = styled(Text);

export function AlertsList({ alerts }: { alerts: AlertItem[] }) {
	return (
		<View className="bg-white rounded-lg border border-[color:var(--tw-color-border)]">
			{alerts.map((a, idx) => (
				<Row
					key={a.id}
					className="px-4 py-3 gap-1"
					style={{ borderTopWidth: idx === 0 ? 0 : 1, borderColor: 'hsl(142 30% 90%)' }}
				>
					<Badge variant={a.severity === 'high' ? 'danger' : a.severity === 'medium' ? 'warning' : 'default'}>
						{a.severity === 'high' ? 'Élevée' : a.severity === 'medium' ? 'Moyenne' : 'Faible'}
					</Badge>
					<Title className="text-foreground font-medium">{a.title}</Title>
					<Time className="text-xs text-[color:var(--tw-color-muted-foreground)]">{new Date(a.createdAt).toLocaleString()}</Time>
				</Row>
			))}
		</View>
	);
}


