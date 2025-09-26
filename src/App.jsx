import { useState, useRef } from 'react';
import './App.css';
import WeatherApp from './WeatherApp';

// Videos
import clearSky from './assets/clearsky.mp4';
import haze from './assets/haze.mp4';
import clouds from './assets/clouds.mp4';
import fog from './assets/fog.mp4';
import rain from './assets/rain.mp4';
import thunderstorm from './assets/thunderstorm.mp4';

// Icons
import hazeIcon from './assets/hazeIcon.png';
import fogIcon from './assets/mist.png';
import cloudsIcon from './assets/clouds.png';
import clearSkyIcon from './assets/clearSky.png';
import rainIcon from './assets/rain.png';
import thunderstormIcon from './assets/thunderstorm.png';
import snowIcon from './assets/snow.png';
import sunnyIcon from './assets/sunny.png';

// Sounds
import rainSound from './assets/rainAndThunder.wav';
import birdsSound from './assets/birdsSound.wav';

function App() {
  const [cityName, setCityName] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [weatherVideo, setWeatherVideo] = useState(clearSky);
  const [weatherSound, setWeatherSound] = useState('');
  const [weatherIcon, setWeatherIcon] = useState('');
  const [error, setError] = useState('');

  const audioRef = useRef(null);

  function formHandler(e) {
    e.preventDefault();
    if (!cityName.trim()) return;
    fetchCurrentWeather(cityName);
  }

  function onChangeHandler(e) {
    setCityName(e.target.value);
  }

  async function fetchCurrentWeather(cityName) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=da3b16eb087b566c183a2a905020d01b&units=metric`;

    try {
      const response = await fetch(url);
      if (!response.ok) {
        setError(`No data found for "${cityName}"`);
        setWeatherData(null);
        return;
      }

      const data = await response.json();
      setWeatherData(data);
      setError('');

      const weather = data.weather[0].main.toLowerCase();

      switch (weather) {
        case 'haze':
          setWeatherVideo(haze);
          setWeatherIcon(hazeIcon);
          setWeatherSound('');
          break;
        case 'clouds':
          setWeatherVideo(clouds);
          setWeatherIcon(cloudsIcon);
          setWeatherSound('');
          break;
        case 'fog':
        case 'mist':
          setWeatherVideo(fog);
          setWeatherIcon(fogIcon);
          setWeatherSound('');
          break;
        case 'rain':
        case 'drizzle':
          setWeatherVideo(rain);
          setWeatherIcon(rainIcon);
          setWeatherSound(rainSound);
          break;
        case 'thunderstorm':
          setWeatherVideo(thunderstorm);
          setWeatherIcon(thunderstormIcon);
          setWeatherSound(rainSound);
          break;
        case 'snow':
          setWeatherVideo(clouds); // you can add snow video if available
          setWeatherIcon(snowIcon);
          setWeatherSound('');
          break;
        case 'clear':
          setWeatherVideo(clearSky);
          setWeatherIcon(sunnyIcon);
          setWeatherSound(birdsSound);
          break;
        default:
          setWeatherVideo(clearSky);
          setWeatherIcon(clearSkyIcon);
          setWeatherSound(birdsSound);
      }
    } catch (err) {
      console.error(err);
      setError('Something went wrong. Please try again.');
    }

    setCityName('');
  }

  return (
    <main>
      <h1>Check your current weather</h1>

      <form onSubmit={formHandler}>
        <input
          value={cityName}
          type="text"
          placeholder="ex : new york"
          onChange={onChangeHandler}
        />
        <button>Search</button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <video src={weatherVideo} autoPlay loop muted id="video-background"></video>

      {weatherSound && (
        <audio ref={audioRef} src={weatherSound} autoPlay />
      )}

      {weatherData && (
        <WeatherApp data={weatherData} icon={weatherIcon}></WeatherApp>
      )}
    </main>
  );
}

export default App;
