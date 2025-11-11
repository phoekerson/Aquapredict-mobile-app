import { getMockApi } from '../lib/mock-data';

describe('analyse fichier (démo)', () => {
	it('retourne un JSON structuré', async () => {
		const res = getMockApi().analyzeFileDemo();
		expect(res.summary).toEqual(expect.any(String));
		expect(Array.isArray(res.charts)).toBe(true);
		expect(Array.isArray(res.tables)).toBe(true);
		expect(Array.isArray(res.insights)).toBe(true);
	});
});


