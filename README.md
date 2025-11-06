# Simple Weather App

A minimal client-side weather app that fetches current conditions by city using the OpenWeather API. Includes a clean UI, units toggle (Celsius/Fahrenheit), and basic loading/error states.

## Features
- Search by city name
- Units toggle: metric (°C) or imperial (°F)
- Displays temperature, description, feels-like, wind, and humidity
- Lightweight, no build step; works by opening `index.html`

## Getting Started
1. Open `config.js` and ensure `WEATHER_API_KEY` is set.
2. Open `index.html` in your browser.

```powershell
# From the project folder
start .\index.html
```

## Project Structure
- `index.html` — App markup and script includes
- `style.css` — Basic styling and layout
- `config.js` — Sets `window.WEATHER_API_KEY`
- `app.js` — Fetches from OpenWeather and renders results

## Notes
- For learning/demo only: the API key is exposed client-side. For production, proxy requests through a backend to keep keys private.

## License
MIT


