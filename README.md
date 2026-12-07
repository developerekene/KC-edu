# Knowledge City (React Native / Expo + AI Studio Web)

Knowledge City is an interactive EdTech mobile application combining structured courses, video lessons, timed skill reflections/tests, city simulation games, and coding challenges.

## Running in AI Studio (Web)

AI Studio runs the exact React Native `App.tsx` and `src/app/**` screens directly in the browser via `react-native-web` and lightweight Vite web shims (`src/web-shims/` + `src/firebase.web.js`):

```bash
npm install
npm run dev
```

## Running in Xcode (iOS / React Native Expo)

All React Native / Expo source files (`App.tsx`, `index.ts`, `app.json`, `babel.config.js`, `eas.json`, `assets/`, `src/app/`, `src/firebase.js`) remain intact. To generate and open the iOS Xcode project locally on macOS:

1. Restore the Expo/React Native dependencies from `package.expo.json` (or install `expo`, `react-native`, `@react-navigation/native`, `@react-navigation/native-stack`, `@expo/vector-icons`, `react-native-safe-area-context`, `react-native-screens`, `react-native-reanimated`, `react-native-toast-message`, `react-native-webview`, `react-native-youtube-iframe`, `@react-native-async-storage/async-storage`).
2. Generate the native iOS project and open it in Xcode:
   ```bash
   npx expo prebuild --platform ios
   open ios/KnowledgeCity.xcworkspace
   ```
   Or build and run directly in the iOS Simulator:
   ```bash
   npx expo run:ios
   ```
