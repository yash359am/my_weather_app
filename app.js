(function () {
  const form = document.getElementById('weather-form');
  const cityInput = document.getElementById('city-input');
  const unitsSelect = document.getElementById('units-select');
  const statusEl = document.getElementById('status');
  const resultEl = document.getElementById('result');
  const locationEl = document.getElementById('location');
  const updatedEl = document.getElementById('updated');
  const tempEl = document.getElementById('temp');
  const descEl = document.getElementById('desc');
  const feelsEl = document.getElementById('feels');
  const windEl = document.getElementById('wind');
  const humidityEl = document.getElementById('humidity');

  const OPENWEATHER_BASE = 'https://api.openweathermap.org/data/2.5/weather';

  function formatTemp(value, units) {
    const suffix = units === 'imperial' ? '°F' : '°C';
    return `${Math.round(value)}${suffix}`;
  }

  function formatWind(speed, units) {
    const suffix = units === 'imperial' ? 'mph' : 'm/s';
    return `${Math.round(speed)} ${suffix}`;
  }

  function formatTime(ts) {
    try {
      return new Date(ts * 1000).toLocaleString();
    } catch (_) {
      return '';
    }
  }

  function showStatus(text, isError) {
    statusEl.textContent = text || '';
    statusEl.style.color = isError ? 'var(--error)' : 'var(--muted)';
  }

  function showResultVisible(isVisible) {
    if (isVisible) resultEl.classList.remove('hidden');
    else resultEl.classList.add('hidden');
  }

  async function fetchWeather(city, units) {
    if (!window.WEATHER_API_KEY) {
      throw new Error('Missing API key. Define WEATHER_API_KEY in config.js');
    }
    const url = new URL(OPENWEATHER_BASE);
    url.searchParams.set('q', city);
    url.searchParams.set('appid', window.WEATHER_API_KEY);
    url.searchParams.set('units', units);

    const res = await fetch(url.toString());
    if (!res.ok) {
      let message = `Request failed (${res.status})`;
      try {
        const data = await res.json();
        if (data && data.message) message = data.message;
      } catch (_) {}
      throw new Error(message);
    }
    return res.json();
  }

  function renderWeather(data, units) {
    const cityName = `${data.name}, ${data.sys?.country || ''}`.trim().replace(/,\s*$/, '');
    locationEl.textContent = cityName || '—';
    updatedEl.textContent = `Updated: ${formatTime(data.dt)}`;
    tempEl.textContent = formatTemp(data.main.temp, units);
    descEl.textContent = (data.weather && data.weather[0] && data.weather[0].description)
      ? data.weather[0].description
      : '—';
    feelsEl.textContent = `Feels like ${formatTemp(data.main.feels_like, units)}`;
    windEl.textContent = `Wind ${formatWind(data.wind.speed, units)}`;
    humidityEl.textContent = `Humidity ${Math.round(data.main.humidity)}%`;
    showResultVisible(true);
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const city = (cityInput.value || '').trim();
    const units = unitsSelect.value || 'metric';
    if (!city) {
      showStatus('Please enter a city name.', true);
      showResultVisible(false);
      return;
    }
    showStatus('Loading…');
    showResultVisible(false);
    try {
      const data = await fetchWeather(city, units);
      renderWeather(data, units);
      showStatus('');
    } catch (err) {
      showStatus(err.message || 'Something went wrong', true);
    }
  });

  // Convenience: try to load a default city once
  window.addEventListener('DOMContentLoaded', () => {
    if (!cityInput.value) {
      cityInput.value = 'London';
    }
  });
})();


