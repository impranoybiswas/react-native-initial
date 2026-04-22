# react-native-initial 🚀

Custom React Native CLI — Expo + NativeWind + TypeScript + Zustand boilerplate with `src/app` folder structure.

---

## Usage

```bash
npx react-native-initial my-app
```

Or with a prompt (no args):

```bash
npx react-native-initial
```

---

## What you get

```
my-app/
├── src/
│   ├── app/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── (auth)/
│   │   │   ├── login.tsx
│   │   │   └── register.tsx
│   │   └── (tabs)/
│   │       ├── index.tsx
│   │       ├── explore.tsx
│   │       └── settings.tsx
│   ├── components/
│   │   ├── ui/        → Button, Input, Card, Typography, Badge, Divider
│   │   └── layout/    → Screen, Header
│   ├── hooks/         → useTheme, useApi, useDebounce
│   ├── lib/           → axios, storage, utils
│   ├── store/         → useAuthStore, useThemeStore (Zustand)
│   ├── constants/     → colors, env vars
│   └── types/         → shared TypeScript types
├── app.json
├── babel.config.js
├── metro.config.js
├── tailwind.config.js
└── tsconfig.json
```

---

## Stack

| Package                                     | Purpose                  |
| ------------------------------------------- | ------------------------ |
| `expo ~52`                                  | Core SDK                 |
| `expo-router ~4`                            | File-based routing       |
| `nativewind ^4`                             | Tailwind CSS for RN      |
| `zustand ^5`                                | State management         |
| `axios ^1.7`                                | HTTP client              |
| `lucide-react-native`                       | Icons                    |
| `react-native-svg`                          | SVG (required by lucide) |
| `@react-native-async-storage/async-storage` | Persistent storage       |

---

## After creating project

```bash
cd my-app
cp .env.example .env
npx expo start
```

---

## Use from GitHub (without npm publish)

```bash
npx github:YOUR_GITHUB_USERNAME/react-native-initial my-app
```

---

## Publish to npm

```bash
npm login
npm publish
```

Then anyone can use:

```bash
npx react-native-initial my-app
```
