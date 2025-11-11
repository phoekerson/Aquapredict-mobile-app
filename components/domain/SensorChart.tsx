import React from 'react';
import { VictoryAxis, VictoryChart, VictoryLine, VictoryTheme, VictoryTooltip, VictoryVoronoiContainer, VictoryLegend } from 'victory-native';
import { Card } from '../ui/Card';

export function SensorChart({
	data,
	title = '24h',
}: {
	data: Array<{ timestamp: string; bacterialLoad: number; viralLoad: number }>;
	title?: string;
}) {
	const bacterial = data.map((d, i) => ({ x: i, y: d.bacterialLoad }));
	const viral = data.map((d, i) => ({ x: i, y: d.viralLoad }));
	return (
		<Card title={`Tendance (${title})`}>
			<VictoryChart
				height={220}
				theme={VictoryTheme.material}
				containerComponent={
					<VictoryVoronoiContainer
						labels={({ datum }) => `${datum.y.toFixed(1)}`}
						labelComponent={<VictoryTooltip flyoutStyle={{ fill: 'white' }} />}
					/>
				}
			>
				<VictoryLegend
					x={50}
					y={0}
					orientation="horizontal"
					gutter={20}
					data={[
						{ name: 'Bactérien', symbol: { fill: 'hsl(142 71% 45%)' } },
						{ name: 'Viral', symbol: { fill: 'hsl(142 15% 35%)' } },
					]}
				/>
				<VictoryAxis tickFormat={() => ''} />
				<VictoryAxis dependentAxis style={{ tickLabels: { fontSize: 10 } }} />
				<VictoryLine data={bacterial} style={{ data: { stroke: 'hsl(142 71% 45%)', strokeWidth: 2 } }} />
				<VictoryLine data={viral} style={{ data: { stroke: 'hsl(142 15% 35%)', strokeWidth: 2, strokeDasharray: '4,4' } }} />
			</VictoryChart>
		</Card>
	);
}


