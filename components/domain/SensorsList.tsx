import React from 'react';
import { View, Text } from 'react-native';
import { styled } from 'nativewind';
import { Sensor } from '../../lib/api';
import { Activity } from 'lucide-react-native';

const Row = styled(View);
const Name = styled(Text);
const Status = styled(Text);

export function SensorsList({ sensors }: { sensors: Sensor[] }) {
	return (
		<View className="bg-white rounded-lg border border-[color:var(--tw-color-border)]">
			{sensors.map((s, idx) => (
				<Row
					key={s.id}
					className="flex-row items-center justify-between px-4 py-3"
					style={{ borderTopWidth: idx === 0 ? 0 : 1, borderColor: 'hsl(142 30% 90%)' }}
				>
					<View className="flex-row items-center gap-2">
						<Activity color="hsl(142 71% 45%)" size={18} />
						<Name className="text-foreground font-medium">{s.name}</Name>
					</View>
					<Status className="text-xs text-[color:var(--tw-color-muted-foreground)]">
						{s.status === 'active' ? 'Actif' : 'Maintenance'}
					</Status>
				</Row>
			))}
		</View>
	);
}


