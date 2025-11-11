import React from 'react';
import { View, Text } from 'react-native';
import { styled } from 'nativewind';
import { Badge } from '../ui/Badge';
import Animated, { useSharedValue, withTiming, useAnimatedStyle } from 'react-native-reanimated';

const Root = styled(View);
const Label = styled(Text);

export function RiskIndicator({
	level,
	confidence = 0.6,
}: {
	level: 'low' | 'medium' | 'high';
	confidence?: number;
}) {
	const progress = useSharedValue(confidence);
	progress.value = withTiming(confidence, { duration: 600 });
	const barStyle = useAnimatedStyle(() => ({
		width: `${Math.round(progress.value * 100)}%`,
	}));
	const map = {
		low: { label: 'Faible', variant: 'success' as const },
		medium: { label: 'Moyen', variant: 'warning' as const },
		high: { label: 'Élevé', variant: 'danger' as const },
	};
	return (
		<Root className="gap-2">
			<Badge variant={map[level].variant}>{`Risque ${map[level].label}`}</Badge>
			<Label className="text-xs text-[color:var(--tw-color-muted-foreground)]">
				Confiance
			</Label>
			<View className="h-2 rounded-full bg-secondary overflow-hidden">
				<Animated.View className="h-full bg-primary" style={barStyle} />
			</View>
		</Root>
	);
}


