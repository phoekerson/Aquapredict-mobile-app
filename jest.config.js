module.exports = {
	preset: 'jest-expo',
	testMatch: ['**/__tests__/**/*.test.ts?(x)'],
	transformIgnorePatterns: [
		'node_modules/(?!(react-native|@react-native|expo(nent)?|@expo(nent)?/.*|expo-.*|@expo/.*|react-native-.*|@react-navigation/.*|victory-native)/)',
	],
};


