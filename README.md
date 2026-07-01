# Agro Cerutti — React Native / Expo

## Setup

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar Supabase
Edite `src/constants/supabase.ts` com suas credenciais:
```ts
export const SUPABASE_URL = 'https://SEU_PROJETO.supabase.co';
export const SUPABASE_ANON_KEY = 'SUA_ANON_KEY';
```

### 3. Rodar no celular
```bash
npx expo start
```
Escaneie o QR code com o **Expo Go** (iOS ou Android).

### 4. Build para produção (iOS/Android)
```bash
npx eas build --platform ios
npx eas build --platform android
```

## Estrutura
```
app/
  _layout.tsx          ← root layout + controle de sessão
  index.tsx            ← redireciona para login ou app
  (auth)/
    login.tsx          ← tela de login
  (app)/
    _layout.tsx        ← drawer navigation
    energia.tsx        ← lista de sensores de energia
    temperatura.tsx    ← lista de sensores climáticos
    caixa-agua.tsx     ← lista de caixas d'água

src/
  constants/
    colors.ts          ← paleta de cores
    supabase.ts        ← credenciais
  models/              ← tipos TypeScript + parsers
  hooks/               ← useDispositivos, etc
  services/
    supabase.ts        ← cliente Supabase configurado
  store/
    auth.store.ts      ← estado de autenticação (Zustand)
  components/
    common/            ← LoadingView, ErrorView, PillStatus
```
