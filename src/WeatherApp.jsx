import React, { useState } from 'react'
import Pie from './Pie';
import compassArrow from './assets/compassArrow.png';
import './WeatherApp.css';
import { Link } from 'react-router';

function WeatherApp({data, icon}) {
  const {name, main, wind, weather, sys} = data;
    
  console.log(new Date(sys.sunset));
  return (
    <>
    <div className="container">
        {/* --- City & Country Info --- */}
        <div className="main-details">
            <div className="cityname">
                City Name : <span>{name}</span>
            </div>
            <Link className="country" state={{countryCode : sys.country}} to={'/country'}>Country :{sys.country}</Link>
        </div>

        {/* --- Current Weather --- */}
        <div className="weather-details">
            <div className="current-temp">
            {Math.round(main.temp)} &deg;C
            </div>
            <div className="current-weather">
            <div className="current-weather-details">
                <img
                src={icon}
                alt={weather[0].main}
                className="icon"
                /> 
                {weather[0].description}
            </div>
            </div>
        </div>

        {/* --- Temps + Humidity (Grid for responsiveness) --- */}
        <div className="weather-temp">
            <div className="temp-container">
            <div className="min-temp">
                Minimum Temp : {Math.round(main.temp_min)} &deg;C
            </div>
            <div className="max-temp">
                Maximum Temp : {Math.round(main.temp_max)} &deg;C
            </div>
            <div className="feels-like">
                Feels Like : {Math.round(main.feels_like)} &deg;C
            </div>
            </div>
            <div className="humidity">
            <Pie percentage={main.humidity} colour={"#FDBB2D"} />
            <div className="humidity-title">Humidity</div>
            </div>
        </div>

        {/* --- Wind Info --- */}
        <div className="weather-wind">
            <div className="arrow-container">
            <img
                src={compassArrow}
                alt="compass arrow"
                style={{ transform: `rotate(${wind.deg}deg)` }}
            />
            </div>
            <div className="speed">{wind.speed} km/h</div>
        </div>
    </div>

    </>
  )
}

export default WeatherApp