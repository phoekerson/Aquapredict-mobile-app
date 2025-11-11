import axios, { AxiosError, AxiosInstance } from 'axios';
import Constants from 'expo-constants';
import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { z } from 'zod';
import { getMockApi } from './mock-data';

const EXPO_URL =
	(Constants.expoConfig?.extra as any)?.API_URL ||
	process.env.EXPO_PUBLIC_API_URL;

const client: AxiosInstance = axios.create({
	baseURL: EXPO_URL || '',
	timeout: 15000,
});

client.interceptors.request.use(async (config) => {
	const token = await SecureStore.getItemAsync('auth_token');
	if (token) {
		config.headers = config.headers ?? {};
		(config.headers as any).Authorization = `Bearer ${token}`;
	}
	return config;
});

let demoMode = false;
export const isDemoMode = () => demoMode;

client.interceptors.response.use(
	(r) => r,
	async (error: AxiosError) => {
		// On network error/timeouts, flip to demo mode
		if (error.code === 'ECONNABORTED' || error.message.includes('Network')) {
			demoMode = true;
		}
		throw error;
	}
);

// Schemas
export const StatsSchema = z.object({
	totalSensors: z.number(),
	activeSensors: z.number(),
	totalReadings: z.number(),
	currentRiskLevel: z.enum(['low', 'medium', 'high']),
	activeAlerts: z.number(),
	lastAnalysisDate: z.string().nullable(),
});
export type Stats = z.infer<typeof StatsSchema>;

export const SensorSchema = z.object({
	id: z.string(),
	name: z.string(),
	status: z.enum(['active', 'maintenance']),
	location: z.string().optional(),
});
export type Sensor = z.infer<typeof SensorSchema>;

export const ReadingSchema = z.object({
	timestamp: z.string(),
	bacterialLoad: z.number(),
	viralLoad: z.number(),
});
export type Reading = z.infer<typeof ReadingSchema>;

export const AlertSchema = z.object({
	id: z.string(),
	severity: z.enum(['low', 'medium', 'high']),
	title: z.string(),
	createdAt: z.string(),
	seen: z.boolean().optional(),
});
export type AlertItem = z.infer<typeof AlertSchema>;

export type AnalysisResult = {
	summary: string;
	charts: Array<{ title: string; series: Array<{ x: string | number; y: number }> }>;
	tables: Array<{ title: string; headers: string[]; rows: string[][] }>;
	insights: string[];
};

// Cache helper (very small SWR-like)
const getCacheKey = (key: string) => `cache:${key}`;
export async function getCached<T>(key: string): Promise<T | null> {
	try {
		const raw = await AsyncStorage.getItem(getCacheKey(key));
		return raw ? (JSON.parse(raw) as T) : null;
	} catch {
		return null;
	}
}
export async function setCached<T>(key: string, value: T) {
	try {
		await AsyncStorage.setItem(getCacheKey(key), JSON.stringify(value));
	} catch {
		// ignore
	}
}

// API with fallback
export const api = {
	async getStats(): Promise<Stats> {
		if (demoMode || !EXPO_URL) {
			const mock = getMockApi();
			const res = await mock.getStats();
			await setCached('stats', res);
			return res;
		}
		try {
			const { data } = await client.get('/api/stats');
			const parsed = StatsSchema.parse(data);
			await setCached('stats', parsed);
			return parsed;
		} catch {
			demoMode = true;
			const cached = await getCached<Stats>('stats');
			return cached ?? (await getMockApi().getStats());
		}
	},
	async listSensors(): Promise<Sensor[]> {
		if (demoMode || !EXPO_URL) {
			return getMockApi().listSensors();
		}
		try {
			const { data } = await client.get('/api/sensors');
			return z.array(SensorSchema).parse(data);
		} catch {
			demoMode = true;
			return getMockApi().listSensors();
		}
	},
	async getSensorReadings(sensorId: string, hours = 24, limit = 50): Promise<Reading[]> {
		if (demoMode || !EXPO_URL) {
			return getMockApi().getSensorReadings(sensorId, hours, limit);
		}
		try {
			const { data } = await client.get(`/api/sensors/${sensorId}/readings`, {
				params: { hours, limit },
			});
			return z.array(ReadingSchema).parse(data);
		} catch {
			demoMode = true;
			return getMockApi().getSensorReadings(sensorId, hours, limit);
		}
	},
	async listAlerts(): Promise<AlertItem[]> {
		if (demoMode || !EXPO_URL) {
			return getMockApi().listAlerts();
		}
		try {
			const { data } = await client.get('/api/alerts');
			return z.array(AlertSchema).parse(data);
		} catch {
			demoMode = true;
			return getMockApi().listAlerts();
		}
	},
	async postAIChat(payload: { message: string; conversationHistory?: any[]; fileAnalysis?: AnalysisResult | null }) {
		if (demoMode || !EXPO_URL) {
			return getMockApi().postAIChat(payload);
		}
		try {
			const { data } = await client.post('/api/ai/chat', payload);
			return data;
		} catch (e) {
			demoMode = true;
			return getMockApi().postAIChat(payload);
		}
	},
	async analyzeFile(formData: FormData): Promise<AnalysisResult> {
		if (demoMode || !EXPO_URL) {
			return getMockApi().analyzeFileDemo();
		}
		try {
			const { data } = await client.post('/api/ai/analyze-file', formData, {
				headers: { 'Content-Type': 'multipart/form-data' },
			});
			return data as AnalysisResult;
		} catch (e: any) {
			// If models not available (404/500), return demo result
			return getMockApi().analyzeFileDemo();
		}
	},
};


