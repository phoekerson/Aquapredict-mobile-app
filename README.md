# AquaPredict (React Native + Expo)

Application mobile iOS/Android “AquaPredict” (dashboard d’alerte épidémique) inspirée de la web app Next.js.

## Stack
- Expo SDK 54, TypeScript strict
- Navigation: Expo Router (s’appuie sur React Navigation)
- UI: NativeWind (Tailwind RN) + composants maison
- Graphiques: react-native-svg + victory-native
- Animations: Reanimated + Moti
- Fichiers: expo-document-picker
- HTTP: axios + interceptors
- Stockage: expo-secure-store (tokens) + AsyncStorage (cache)
- Env: expo-constants + variables publiques
- Validation: zod
- Tests: jest-expo + React Native Testing Library

## Installation
```bash
npm install
```

Si nécessaire, configurez les variables d’environnement:
- EXPO_PUBLIC_API_URL
- EXPO_PUBLIC_GEMINI_API_KEY (si le client doit appeler directement une IA; sinon la clé reste côté serveur)

Vous pouvez aussi définir `extra.API_URL` dans `app.json` (injecté depuis env).

## Lancer l’app
```bash
npx expo start
```
Ouvrez dans Expo Go, un émulateur Android ou un simulateur iOS.

## API attendue (compat Next.js)
- GET /api/stats
- GET/POST /api/sensors
- GET/POST /api/sensors/:id/readings?hours=24&limit=50
- GET/POST /api/analysis
- GET/PATCH /api/alerts
- POST /api/ai/chat
- POST /api/ai/analyze-file (FormData: file)

Fallback démo automatique si l’API est indisponible. Une bannière “Mode démo” s’affiche.

## Tests
```bash
npm test
```

## Palette (clair uniquement)
- --primary: hsl(142 71% 45%); --primary-foreground: hsl(0 0% 100%)
- --background: hsl(0 0% 100%); --foreground: hsl(142 72% 7%)
- --secondary: hsl(142 30% 94%); --secondary-foreground: hsl(142 72% 7%)
- --muted: hsl(142 30% 96%); --muted-foreground: hsl(142 15% 35%)
- --border/input: hsl(142 30% 90%); --ring: hsl(142 71% 45%)
