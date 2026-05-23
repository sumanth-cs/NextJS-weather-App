import React, { useState, useEffect } from 'react';
import styles from "../styles/Weather.module.css"

const Weather = ({ location }) => {
    const [weatherData, setWeatherData] = useState(null);

    useEffect(() => {
        const fetchWeatherData = async () => {
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=hassan&appid=20816d2ba843292e85f5cb5d09b64b1c&units=metric`);
            const data = await response.json();
            setWeatherData(data);
        };
        fetchWeatherData();
    }, [location]);

    if (!weatherData) {
        return <div>Loading weather data...</div>;
    }

    const currentWeather = {
        temperature: Math.round(weatherData.main.temp),
        condition: weatherData.weather[0].main,
        icon: weatherData.weather[0].icon,
    };

    const forecastWeather = [];

    useEffect(() => {
        const fetchForecastData = async () => {
            const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=hassan&appid=20816d2ba843292e85f5cb5d09b64b1c&units=metric`);
            const data = await response.json();
            data.list.forEach((item) => {
                const date = new Date(item.dt * 1000);
                const day = date.toLocaleDateString('en-US', { weekday: 'short' });
                const time = date.toLocaleTimeString('en-US', { hour: 'numeric' });
                const temperature = Math.round(item.main.temp);
                const condition = item.weather[0].main;
                const icon = item.weather[0].icon;
                forecastWeather.push({ day, time, temperature, condition, icon });
            });
        };
        fetchForecastData();
    }, [location]);

    return (
        <div className={styles.weather}>
            <div className={styles.current}>
                <div className={styles.icon}>
                    <img src={`http://openweathermap.org/img/w/${currentWeather.icon}.png`} alt={currentWeather.condition} />
                </div>
                <div className={styles.temperature}>{currentWeather.temperature}&deg;C</div>
                <div className={styles.condition}>{currentWeather.condition}</div>
            </div>
            <div className={styles.forecast}>
                {forecastWeather.map((item, index) => (
                    <div key={index} className={styles.forecastItem}>
                        <div className={styles.forecastDay}>{item.day}</div>
                        <div className={styles.forecastIcon}>
                            <img src={`http://openweathermap.org/img/w/${item.icon}.png`} alt={item.condition} />
                        </div>
                        <div className={styles.forecastTemp}>
                            <span className={styles.forecastTempMax}>{item.temperature}&deg;C</span>
                            <span className={styles.forecastTempMin}>{item.temperature}&deg;C</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Weather;
