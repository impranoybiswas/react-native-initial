# RN Starter 🚀

A production-ready React Native boilerplate using **Expo Router**, **NativeWind**, **Zustand**, and **TypeScript**.

---

## 📁 Folder Structure

```
src/
├── app/
│   ├── _layout.tsx          # Root layout
│   ├── index.tsx            # Entry redirect
│   ├── (auth)/
│   │   ├── _layout.tsx
│   │   ├── login.tsx
│   │   └── register.tsx
│   └── (tabs)/
│       ├── _layout.tsx
│       ├── index.tsx        # Home
│       ├── explore.tsx
│       └── settings.tsx
├── components/
│   ├── ui/                  # Button, Input, Card, Typography, Badge, Divider
│   └── layout/              # Screen, Header
├── constants/               # Colors, app constants
├── hooks/                   # useTheme, useApi, useDebounce
├── lib/                     # axios, storage, utils
├── store/                   # useAuthStore, useThemeStore (Zustand)
└── types/                   # Shared TypeScript types
```

---

## ⚡ Quick Start

### 1. Install dependencies
```bash
npm install --legacy-peer-deps
```

### 2. Setup environment
```bash
cp .env.example .env
# Edit .env with your values
```

### 3. Start the app
```bash
npx expo start
```

---

## 📦 Stack

| Package | Purpose |
|---|---|
| `expo` ~52 | Core Expo SDK |
| `expo-router` ~4 | File-based routing |
| `nativewind` ^4 | Tailwind CSS for RN |
| `zustand` ^5 | State management |
| `axios` ^1.7 | HTTP client |
| `lucide-react-native` | Icons |
| `react-native-svg` | SVG support (required by lucide) |
| `@react-native-async-storage/async-storage` | Persistent storage |

---

## 🎨 Theming

Theme is managed via Zustand and persisted in AsyncStorage.

```tsx
import { useTheme } from "@/hooks/useTheme";

const { isDark, colors, toggleTheme } = useTheme();
```

---

## 🔐 Auth

Auth state is managed via `useAuthStore`. On app boot, it loads persisted session from AsyncStorage.

```tsx
import { useAuthStore } from "@/store/useAuthStore";

const { user, setUser, logout, isAuthenticated } = useAuthStore();
```

---

## 🧩 Components

```tsx
import { Button, Input, Card, Typography, Badge, Divider } from "@/components/ui";
import { Screen, Header } from "@/components/layout";
```

---

## 🌐 API

Axios instance is pre-configured with base URL and interceptors.

```tsx
import api from "@/lib/axios";

const res = await api.get("/users");
```

---

## 📝 Path Aliases

```tsx
import { useTheme } from "@/hooks/useTheme";
import { Button } from "@/components/ui";
import { Colors } from "@/constants";
```

---

## 🚀 Adding a New Screen

1. Create `src/app/(tabs)/newscreen.tsx`
2. Add to `(tabs)/_layout.tsx` Tabs config
3. Done ✅

---

## 📌 Tips

- Replace mock auth in `login.tsx` / `register.tsx` with your real API
- Uncomment token attachment in `src/lib/axios.ts` interceptor
- Add more Zustand stores in `src/store/`
- All colors are in `src/constants/colors.ts`
