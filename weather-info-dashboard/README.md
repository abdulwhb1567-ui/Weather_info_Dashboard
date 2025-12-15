# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:


## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Weather Info Dashboard

This project implements a small Weather Info Dashboard that fetches current weather data from the OpenWeatherMap API.

Quick start

1. Create a `.env` file in the project root (same folder as `package.json`) with your OpenWeatherMap API key:

```
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

2. Install and run:

```bash
npm install
npm run dev
```

3. Open the shown `localhost` URL, enter a city name, and press Search.

Notes on states

- Loading: a spinner and "Loading weather…" text displays while the request is running.
- Error: shows friendly messages for invalid city (404), API rate limit (429), and network failures.
- Success: displays temperature, humidity, and condition with an icon.

Testing without an API key: you will see an explicit message asking to set `VITE_OPENWEATHER_API_KEY`.
