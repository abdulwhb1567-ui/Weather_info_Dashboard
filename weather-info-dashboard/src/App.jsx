import {useState} from 'react'
import './App.css'

export default function App() {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [weather, setWeather] = useState(null)

  // Fetch weather from OpenWeatherMap using Vite env var VITE_OPENWEATHER_API_KEY
  async function fetchWeather(city) {
    const key = import.meta.env.VITE_OPENWEATHER_API_KEY
    if (!key) {
      setError('API key not found. Set VITE_OPENWEATHER_API_KEY in .env')
      return
    }

    setLoading(true)
    setError(null)
    setWeather(null)

    try {
      const resp = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${key}`,
      )

      // Handle HTTP errors explicitly so we can show friendly messages
      if (!resp.ok) {
        if (resp.status === 404) {
          setError('City not found. Please check the city name.')
        } else if (resp.status === 429) {
          setError('API rate limit exceeded. Try again later.')
        } else {
          setError(`Server error (status ${resp.status}).`)
        }
        setLoading(false)
        return
      }

      const data = await resp.json()
      // Success: store only needed fields
      setWeather({
        city: data.name,
        country: data.sys?.country,
        temp: data.main?.temp,
        humidity: data.main?.humidity,
        condition: data.weather?.[0]?.description,
        icon: data.weather?.[0]?.icon,
      })
    } catch (e) {
      // Network errors or CORS failures end up here
      setError('Network error. Please check your connection.')
    } finally {
      setLoading(false)
    }
  }

  function handleSubmit(e) {
    e?.preventDefault()
    const city = query.trim()
    if (!city) return setError('Please enter a city name.')
    fetchWeather(city)
  }

  return (
    <div className="app">
      <h1>Weather Info Dashboard</h1>

      <form onSubmit={handleSubmit} className="search">
        <input
          aria-label="City name"
          placeholder="Enter city (e.g. London)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div className="status">
        {loading && (
          <div className="loading">
            <div className="spinner" aria-hidden="true" />
            <div>Loading weather…</div>
          </div>
        )}

        {error && (
          // Error state: display friendly text
          <div className="error">{error}</div>
        )}

        {weather && (
          // Success state: show weather details
          <div className="card">
            <div className="card-header">
              <h2>
                {weather.city}, {weather.country}
              </h2>
              {weather.icon && (
                <img
                  src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
                  alt={weather.condition}
                />
              )}
            </div>

            <div className="card-body">
              <div className="row">Temperature: <strong>{weather.temp} °C</strong></div>
              <div className="row">Humidity: <strong>{weather.humidity}%</strong></div>
              <div className="row">Condition: <strong>{weather.condition}</strong></div>
            </div>
          </div>
        )}
      </div>

      <footer className="notes">
        <small>
          Notes: Enter a city and press Search. Loading shows a spinner; errors include invalid
          city, network failures, and API rate limits.
        </small>
      </footer>
    </div>
  )
}
