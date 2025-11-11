import { addHours, formatISO, subHours } from './time';

const SENSOR_IDS = ['S-101', 'S-202', 'S-303', 'S-404'];

function noise(amplitude: number) {
	return (Math.random() - 0.5) * 2 * amplitude;
}

function generateSeries(hours = 24, points = 50) {
	const now = new Date();
	const start = subHours(now, hours);
	const stepMs = (now.getTime() - start.getTime()) / points;
	const out: Array<{ timestamp: string; bacterialLoad: number; viralLoad: number }> = [];
	for (let i = 0; i < points; i++) {
		const t = new Date(start.getTime() + i * stepMs);
		const x = i / points;
		const bacterial = 50 + 25 * Math.sin(2 * Math.PI * x) + noise(8);
		const viral = 30 + 15 * Math.cos(2 * Math.PI * x) + noise(6);
		out.push({
			timestamp: formatISO(t),
			bacterialLoad: Math.max(0, Number(bacterial.toFixed(2))),
			viralLoad: Math.max(0, Number(viral.toFixed(2))),
		});
	}
	return out;
}

export function getMockApi() {
	return {
		async getStats() {
			const totalSensors = SENSOR_IDS.length;
			const activeSensors = 3;
			const totalReadings = 4 * 50;
			const currentRiskLevel = 'medium' as const;
			const activeAlerts = 2;
			const lastAnalysisDate = formatISO(subHours(new Date(), 3));
			return {
				totalSensors,
				activeSensors,
				totalReadings,
				currentRiskLevel,
				activeAlerts,
				lastAnalysisDate,
			};
		},
		async listSensors() {
			return SENSOR_IDS.map((id, idx) => ({
				id,
				name: `Capteur ${id}`,
				status: idx % 3 === 0 ? 'maintenance' : 'active',
				location: ['Station A', 'Station B', 'Station C', 'Station D'][idx % 4],
			}));
		},
		async getSensorReadings(sensorId: string, hours = 24, limit = 50) {
			return generateSeries(hours, limit);
		},
		async listAlerts() {
			return [
				{
					id: 'A-1',
					severity: 'high',
					title: 'Augmentation virale station B',
					createdAt: formatISO(subHours(new Date(), 2)),
					seen: false,
				},
				{
					id: 'A-2',
					severity: 'medium',
					title: 'Charge bactérienne fluctuante station D',
					createdAt: formatISO(subHours(new Date(), 5)),
					seen: false,
				},
			];
		},
		async postAIChat(payload: { message: string }) {
			return {
				reply:
					"Mode démo: je détecte une tendance stable sur 24h. Surveillez la station B où une hausse virale est observée.",
			};
		},
		analyzeFileDemo() {
			return {
				summary:
					'Analyse démo: Les données indiquent une légère hausse virale dans les 6 dernières heures. Risque global: moyen.',
				charts: [
					{
						title: 'Charge virale estimée',
						series: generateSeries(24, 24).map((d, i) => ({ x: i, y: d.viralLoad })),
					},
				],
				tables: [
					{
						title: 'Synthèse par station',
						headers: ['Station', 'Risque', 'Confiance'],
						rows: [
							['A', 'Faible', '0.76'],
							['B', 'Moyen', '0.64'],
							['C', 'Faible', '0.81'],
						],
					},
				],
				insights: [
					'Station B à surveiller: tendance virale haussière.',
					'Pas de signaux bactériens inquiétants.',
				],
			};
		},
	};
}

// tiny date helpers without extra deps
export function subHours(date: Date, hours: number) {
	return new Date(date.getTime() - hours * 60 * 60 * 1000);
}
export function addHours(date: Date, hours: number) {
	return new Date(date.getTime() + hours * 60 * 60 * 1000);
}
export function formatISO(date: Date) {
	return date.toISOString();
}


